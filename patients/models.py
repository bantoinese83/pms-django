
from django.core.exceptions import ValidationError
from django.db import models
from django.db.models import Q
from django.utils import timezone

from clinics.models import Clinic


class PatientQuerySet(models.QuerySet):
    """Custom QuerySet for Patient model to provide common filters."""

    def active(self) -> 'PatientQuerySet':
        return self.filter(status='active')

    def new_patients(self) -> 'PatientQuerySet':
        return self.filter(status='new')

    def search(self, query: str) -> 'PatientQuerySet':
        if not query:
            return self
        return self.filter(
            Q(first_name__icontains=query)
            | Q(last_name__icontains=query)
            | Q(condition__icontains=query)
            | Q(email__icontains=query)
        )


class PatientManager(models.Manager):
    """Custom Manager for Patient model using PatientQuerySet."""

    def get_queryset(self) -> PatientQuerySet:
        return PatientQuerySet(self.model, using=self._db)

    def active(self) -> PatientQuerySet:
        return self.get_queryset().active()

    def search(self, query: str) -> PatientQuerySet:
        return self.get_queryset().search(query)


class Patient(models.Model):
    """
    Represents a patient within the multi-clinic system.
    Stores core demographic and clinical assignment data.
    """

    STATUS_CHOICES = [
        ('active', 'Active'),
        ('inactive', 'Inactive'),
        ('new', 'New'),
    ]
    GENDER_CHOICES = [
        ('Male', 'Male'),
        ('Female', 'Female'),
        ('Non-binary', 'Non-binary'),
        ('Prefer not to say', 'Prefer not to say'),
    ]

    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    dob = models.DateField(verbose_name='Date of Birth')
    gender = models.CharField(max_length=20, choices=GENDER_CHOICES)
    clinic = models.ForeignKey(Clinic, on_delete=models.CASCADE, related_name='patients')
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='new')
    condition = models.CharField(max_length=100, blank=True, help_text='Primary medical condition')
    insurance_id = models.CharField(max_length=50, blank=True, verbose_name='Insurance ID')
    phone = models.CharField(max_length=20, blank=True)
    email = models.EmailField(blank=True)
    physician = models.CharField(
        max_length=100, blank=True, help_text='Referring or primary physician'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    objects = PatientManager()

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['last_name', 'first_name']),
            models.Index(fields=['status']),
            models.Index(fields=['clinic']),
        ]

    def __str__(self) -> str:
        return f'{self.first_name} {self.last_name}'

    def clean(self):
        """Custom validation for Patient model."""
        if self.dob and self.dob > timezone.now().date():
            raise ValidationError({'dob': 'Date of birth cannot be in the future.'})

    @property
    def full_name(self) -> str:
        """Returns the patient's full name."""
        return f'{self.first_name} {self.last_name}'

    @property
    def age(self) -> int:
        """Calculates the patient's age based on date of birth."""
        today = timezone.now().date()
        return (
            today.year - self.dob.year - ((today.month, today.day) < (self.dob.month, self.dob.day))
        )


class MedicalHistory(models.Model):
    """Stores detailed medical history, medications, and surgical notes for a patient."""

    patient = models.OneToOneField(
        Patient, on_delete=models.CASCADE, related_name='medical_history'
    )
    conditions = models.JSONField(
        default=list, blank=True, help_text='List of diagnosed conditions'
    )
    medications = models.JSONField(
        default=list, blank=True, help_text='List of current medications'
    )
    surgeries = models.TextField(blank=True, help_text='Surgical history details')
    family_history = models.TextField(blank=True, help_text='Family medical history details')
    notes = models.TextField(blank=True, help_text='Additional clinical notes')

    class Meta:
        verbose_name_plural = 'Medical Histories'

    def __str__(self) -> str:
        return f'Medical History for {self.patient}'


class AllergyTest(models.Model):
    """Records individual allergy test results and reaction grades."""

    CATEGORY_CHOICES = [
        ('Environmental', 'Environmental'),
        ('Food', 'Food'),
        ('Drug', 'Drug'),
        ('Contact', 'Contact'),
        ('Insect', 'Insect'),
    ]
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name='allergy_tests')
    name = models.CharField(max_length=100, help_text='Name of the allergen')
    grade = models.IntegerField(default=0, help_text='Reaction grade (0-4)')
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    date = models.DateField()
    result = models.CharField(max_length=50, help_text='Result description (e.g. Positive)')

    class Meta:
        ordering = ['-date']

    def __str__(self) -> str:
        return f'{self.name} test for {self.patient}'


class Protocol(models.Model):
    """Defines a treatment protocol and tracks a patient's progress through its steps."""

    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name='protocols')
    name = models.CharField(max_length=100, help_text='Name of the treatment protocol')
    protocol_type = models.CharField(max_length=50, blank=True)
    start_date = models.DateField()
    steps = models.JSONField(default=list, help_text='Ordered list of protocol steps')
    current_step = models.IntegerField(default=0, help_text='Index of the current active step')
    note = models.TextField(blank=True, help_text='Protocol-specific progress notes')

    def __str__(self) -> str:
        return f'{self.name} for {self.patient}'

    @property
    def progress_percentage(self) -> int:
        """Calculates the percentage completion of the protocol."""
        if not self.steps:
            return 0
        return int(((self.current_step + 1) / len(self.steps)) * 100)


class VisitLog(models.Model):
    """Chronological log of clinical visits and encounters."""

    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name='visits')
    date = models.DateField(default=timezone.now)
    title = models.CharField(max_length=200, help_text='Visit title or primary reason')
    note = models.TextField(blank=True, help_text='Visit details and assessment')
    tags = models.JSONField(default=list, blank=True, help_text='Tags for visit categorization')

    class Meta:
        ordering = ['-date']

    def __str__(self) -> str:
        return f'Visit on {self.date} for {self.patient}'
