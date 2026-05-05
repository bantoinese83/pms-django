import datetime

from django.test import TestCase

from core.models import User

from .models import Clinic, MedicalHistory, Patient


class PatientModelTest(TestCase):
    def setUp(self):
        self.clinic = Clinic.objects.create(name='Test Clinic', color_code='#000000')
        self.patient = Patient.objects.create(
            first_name='John',
            last_name='Doe',
            dob=datetime.date(1990, 1, 1),
            gender='Male',
            clinic=self.clinic,
            status='active',
        )

    def test_patient_str(self):
        self.assertEqual(str(self.patient), 'John Doe')

    def test_full_name(self):
        self.assertEqual(self.patient.full_name, 'John Doe')

    def test_age_calculation(self):
        # This test assumes current year is 2026 based on metadata
        # 2026 - 1990 = 36
        self.assertEqual(self.patient.age, 36)

    def test_medical_history_creation(self):
        # Test the O2O relationship
        MedicalHistory.objects.create(patient=self.patient, conditions=['Asthma'])
        self.assertEqual(self.patient.medical_history.conditions, ['Asthma'])


class PatientViewTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(username='testuser', password='password')
        self.client.login(username='testuser', password='password')
        self.clinic = Clinic.objects.create(name='Test Clinic', color_code='#000000')
        for i in range(10):
            Patient.objects.create(
                first_name=f'Patient{i}',
                last_name='Test',
                dob=datetime.date(1990, 1, 1),
                gender='Male',
                clinic=self.clinic,
                status='active' if i % 2 == 0 else 'new',
            )

    def test_patient_list_view(self):
        response = self.client.get('/patients/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.context['patients']), 10)

    def test_patient_filter_by_status(self):
        response = self.client.get('/patients/?status=new')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.context['patients']), 5)

    def test_patient_search(self):
        response = self.client.get('/patients/?search=Patient1')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.context['patients']), 1)
