import os

import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from core.models import User


def create_users():
    # Create an admin user
    if not User.objects.filter(username='admin').exists():
        User.objects.create_superuser(
            username='admin',
            email='admin@caretrack.com',
            password='password123',
            first_name='Rachel',
            last_name='Kim',
            role=User.Role.ADMIN,
            title='Dr.',
        )
        print("Admin user 'admin' created with password 'password123'")
    else:
        print('Admin user already exists')

    # Create a doctor user
    if not User.objects.filter(username='doctor').exists():
        User.objects.create_user(
            username='doctor',
            email='doctor@caretrack.com',
            password='password123',
            first_name='John',
            last_name='Smith',
            role=User.Role.DOCTOR,
            title='Dr.',
        )
        print("Doctor user 'doctor' created with password 'password123'")


if __name__ == '__main__':
    create_users()
