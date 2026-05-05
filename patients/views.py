import logging
from typing import Any

from django.contrib.auth.decorators import login_required
from django.contrib.auth.mixins import LoginRequiredMixin
from django.db.models import QuerySet
from django.http import HttpRequest, HttpResponse
from django.shortcuts import get_object_or_404
from django.template.loader import render_to_string
from django.urls import reverse_lazy
from django.views.generic import CreateView, ListView

from .forms import PatientForm
from .models import MedicalHistory, Patient

logger = logging.getLogger('pms')


class PatientListView(LoginRequiredMixin, ListView):
    """
    View to display a list of patients with filtering and search capabilities.
    """

    model = Patient
    template_name = 'patients/patient_list.html'
    context_object_name = 'patients'

    def get_template_names(self):
        if self.request.headers.get('HX-Request'):
            return ['patients/patient_list_content.html']
        return [self.template_name]

    def get_queryset(self) -> QuerySet:
        """
        Retrieves the optimized and filtered queryset of patients.
        """
        queryset = Patient.objects.select_related('clinic').all()

        clinic_name = self.request.GET.get('clinic')
        status = self.request.GET.get('status')
        search_query = self.request.GET.get('search')

        if clinic_name:
            queryset = queryset.filter(clinic__name=clinic_name)

        if status and status != 'all':
            queryset = queryset.filter(status=status)

        if search_query:
            queryset = queryset.search(search_query)

        return queryset


@login_required
def patient_detail_fragment(request: HttpRequest, pk: int) -> HttpResponse:
    """
    Returns a rendered HTML fragment of a patient's details for AJX/HTMX injection.
    """
    patient = get_object_or_404(
        Patient.objects.prefetch_related(
            'allergy_tests', 'protocols', 'visits', 'medical_history'
        ).select_related('clinic'),
        pk=pk,
    )

    context: dict[str, Any] = {'patient': patient}
    html = render_to_string('patients/partials/patient_detail_panel.html', context, request=request)

    return HttpResponse(html)


class PatientCreateView(LoginRequiredMixin, CreateView):
    """
    View to handle the registration of a new patient.
    """

    model = Patient
    form_class = PatientForm
    template_name = 'patients/patient_form.html'
    success_url = reverse_lazy('patient_list')

    def get_template_names(self):
        if self.request.headers.get('HX-Request'):
            return ['patients/patient_form_content.html']
        return [self.template_name]

    def form_valid(self, form: Any) -> HttpResponse:
        """
        Automatically creates a MedicalHistory record upon successful patient registration.
        """
        logger.info(
            f'Registering new patient: {form.cleaned_data.get("first_name")} {form.cleaned_data.get("last_name")}'
        )
        response = super().form_valid(form)

        # Ensure MedicalHistory exists for the new patient
        MedicalHistory.objects.get_or_create(patient=self.object)

        return response
