from clinics.models import Clinic


def clinic_context(request):
    return {
        'all_clinics': Clinic.objects.all(),
    }
