import datetime
import os

import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from clinics.models import Clinic
from patients.models import AllergyTest, MedicalHistory, Patient, Protocol, VisitLog


def populate():
    # Create Clinics
    clinics_data = [
        {'name': 'North Side', 'color_code': '#1a4a6b'},
        {'name': 'Westfield', 'color_code': '#2d7a9e'},
        {'name': 'Downtown', 'color_code': '#3da069'},
        {'name': 'East End', 'color_code': '#c0792b'},
    ]

    clinic_objs = {}
    for c in clinics_data:
        obj, _ = Clinic.objects.get_or_create(
            name=c['name'], defaults={'color_code': c['color_code']}
        )
        clinic_objs[c['name']] = obj

    # Create Patients
    patients_data = [
        {
            'first_name': 'Marcus',
            'last_name': 'Johnson',
            'dob': datetime.date(1978, 3, 14),
            'gender': 'Male',
            'clinic': clinic_objs['North Side'],
            'status': 'active',
            'condition': 'Allergic Rhinitis',
            'insurance_id': 'INS-004521',
            'phone': '(614) 555-0142',
            'email': 'm.johnson@email.com',
            'physician': 'Dr. Park',
            'history': {
                'conditions': ['Allergic Rhinitis', 'Mild Asthma', 'Seasonal Allergies'],
                'medications': ['Cetirizine 10mg', 'Fluticasone nasal spray', 'Albuterol PRN'],
                'surgeries': 'None',
                'family_history': 'Mother: Asthma. Father: Hypertension.',
                'notes': 'Patient reports significant improvement in nasal symptoms.',
            },
            'allergies': [
                {
                    'name': 'Tree Pollen',
                    'grade': 3,
                    'category': 'Environmental',
                    'date': datetime.date(2024, 1, 15),
                    'result': 'Positive',
                },
                {
                    'name': 'Dust Mites',
                    'grade': 2,
                    'category': 'Environmental',
                    'date': datetime.date(2024, 1, 15),
                    'result': 'Positive',
                },
                {
                    'name': 'Cat Dander',
                    'grade': 4,
                    'category': 'Environmental',
                    'date': datetime.date(2024, 1, 15),
                    'result': 'Positive',
                },
            ],
            'protocols': [
                {
                    'name': 'Subcutaneous Immunotherapy',
                    'protocol_type': 'SCIT',
                    'start_date': datetime.date(2024, 2, 10),
                    'steps': [
                        'Build-up phase 1',
                        'Build-up phase 2',
                        'Build-up phase 3',
                        'Maintenance phase',
                        'Annual review',
                    ],
                    'current_step': 2,
                    'note': 'Currently in build-up phase 3.',
                }
            ],
            'visits': [
                {
                    'date': datetime.date(2024, 12, 2),
                    'title': 'Immunotherapy injection #18',
                    'note': 'No adverse reactions.',
                    'tags': ['Injection', 'Routine'],
                },
                {
                    'date': datetime.date(2024, 11, 18),
                    'title': 'Follow-up visit',
                    'note': 'Symptom review.',
                    'tags': ['Follow-up'],
                },
            ],
        },
        {
            'first_name': 'Elena',
            'last_name': 'Rodriguez',
            'dob': datetime.date(1992, 7, 22),
            'gender': 'Female',
            'clinic': clinic_objs['Westfield'],
            'status': 'active',
            'condition': 'Food Allergy',
            'insurance_id': 'INS-007834',
            'phone': '(614) 555-0287',
            'email': 'e.rodriguez@email.com',
            'physician': 'Dr. Chen',
            'history': {
                'conditions': ['Peanut Allergy (Grade 4)', 'Tree Nut Allergy', 'Urticaria'],
                'medications': ['Epinephrine auto-injector x2', 'Loratadine 10mg'],
                'surgeries': 'Appendectomy 2018',
                'family_history': 'Sister: Peanut allergy.',
                'notes': 'Patient carries EpiPen at all times.',
            },
            'allergies': [
                {
                    'name': 'Peanuts',
                    'grade': 4,
                    'category': 'Food',
                    'date': datetime.date(2023, 8, 20),
                    'result': 'Positive',
                },
                {
                    'name': 'Tree Nuts',
                    'grade': 3,
                    'category': 'Food',
                    'date': datetime.date(2023, 8, 20),
                    'result': 'Positive',
                },
            ],
            'protocols': [
                {
                    'name': 'Oral Immunotherapy - Peanut',
                    'protocol_type': 'OIT',
                    'start_date': datetime.date(2024, 10, 5),
                    'steps': [
                        'Initial dose escalation',
                        'Up-dosing phase 1',
                        'Up-dosing phase 2',
                        'Maintenance dose',
                        'Long-term maintenance',
                    ],
                    'current_step': 1,
                    'note': 'Grade 2 reaction at last dose.',
                }
            ],
            'visits': [
                {
                    'date': datetime.date(2024, 12, 5),
                    'title': 'Adverse reaction assessment',
                    'note': 'Grade 2 reaction to peanut protein.',
                    'tags': ['Adverse event'],
                },
            ],
        },
    ]

    for p_data in patients_data:
        history_data = p_data.pop('history')
        allergies_data = p_data.pop('allergies')
        protocols_data = p_data.pop('protocols')
        visits_data = p_data.pop('visits')

        patient, _ = Patient.objects.get_or_create(
            first_name=p_data['first_name'], last_name=p_data['last_name'], defaults=p_data
        )

        MedicalHistory.objects.get_or_create(patient=patient, defaults=history_data)

        for a in allergies_data:
            AllergyTest.objects.get_or_create(patient=patient, name=a['name'], defaults=a)

        for pr in protocols_data:
            Protocol.objects.get_or_create(patient=patient, name=pr['name'], defaults=pr)

        for v in visits_data:
            VisitLog.objects.get_or_create(
                patient=patient, title=v['title'], date=v['date'], defaults=v
            )

    print('Database populated successfully!')


if __name__ == '__main__':
    populate()
