import logging
from typing import Any

from django.contrib.auth.mixins import LoginRequiredMixin
from django.db.models import Count
from django.views.generic import TemplateView

from clinics.models import Clinic
from patients.models import AllergyTest, Patient, Protocol

logger = logging.getLogger('pms')


class DashboardView(LoginRequiredMixin, TemplateView):
    """
    Main system dashboard providing high-level metrics, clinic breakdowns,
    recent activity, and actionable alerts.
    """

    template_name = 'dashboard/index.html'

    def get_template_names(self):
        if self.request.headers.get('HX-Request'):
            return ['dashboard/index_content.html']
        return [self.template_name]

    def get_context_data(self, **kwargs: Any) -> dict[str, Any]:
        """
        Aggregates data for dashboard visualization.
        """
        context = super().get_context_data(**kwargs)

        # High-level Metrics
        # Note: Using count() is efficient in Django as it translates to SQL COUNT
        context['total_patients'] = Patient.objects.count()
        context['active_protocols'] = Protocol.objects.count()
        context['total_allergy_tests'] = AllergyTest.objects.count()
        context['active_clinics'] = Clinic.objects.count()

        # Clinic Breakdown with Annotation
        context['clinics_summary'] = Clinic.objects.annotate(patient_count=Count('patients')).all()

        # Recent Patient Activity
        context['recent_patients'] = Patient.objects.select_related('clinic').order_by(
            '-created_at'
        )[:5]

        # Actionable Alerts (Placeholder for business logic integration)
        context['alerts'] = [
            {
                'type': 'amber',
                'title': 'Marcus Johnson — Protocol review due',
                'meta': 'North Side Clinic · Immunotherapy step 4 pending assessment',
            },
            {
                'type': 'red',
                'title': 'Elena Rodriguez — Allergy reaction logged',
                'meta': 'Westfield Clinic · Grade 2 reaction to dust mite extract',
            },
        ]

        logger.debug('Dashboard data aggregated successfully.')
        return context


class ReportingView(LoginRequiredMixin, TemplateView):
    """
    Comprehensive reporting view for clinical performance and adherence analytics.
    """

    template_name = 'dashboard/reporting.html'

    def get_template_names(self):
        if self.request.headers.get('HX-Request'):
            return ['dashboard/reporting_content.html']
        return [self.template_name]

    def get_context_data(self, **kwargs: Any) -> dict[str, Any]:
        """
        Retrieves complex reporting data for charts and tables.
        """
        context = super().get_context_data(**kwargs)

        # In a real production app, these might be pre-calculated or cached
        # context['clinic_performance'] = ...

        return context
