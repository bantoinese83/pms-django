from django.contrib.auth.models import AbstractUser
from django.db import models
from django.db.models.signals import post_save
from django.dispatch import receiver


class User(AbstractUser):
    """
    Custom user model for the clinical system.
    Extends base Django user with roles and profile metadata.
    """

    class Role(models.TextChoices):
        ADMIN = 'admin', 'Administrator'
        DOCTOR = 'doctor', 'Medical Doctor'
        NURSE = 'nurse', 'Nurse'
        STAFF = 'staff', 'Administrative Staff'

    role = models.CharField(max_length=20, choices=Role.choices, default=Role.STAFF)
    title = models.CharField(max_length=50, blank=True, help_text='e.g. Dr., Prof.')

    def __str__(self):
        if self.title:
            return f'{self.title} {self.get_full_name() or self.username}'
        return self.get_full_name() or self.username

    @property
    def initials(self):
        if self.first_name and self.last_name:
            return f'{self.first_name[0]}{self.last_name[0]}'.upper()
        return self.username[:2].upper()


class Profile(models.Model):
    """
    Extended profile for clinical staff.
    Stores professional details, contact info, and preferences.
    """
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    avatar = models.ImageField(upload_to='profiles/avatars/', null=True, blank=True)
    specialty = models.CharField(max_length=100, blank=True)
    department = models.CharField(max_length=100, blank=True)
    bio = models.TextField(blank=True)
    phone_number = models.CharField(max_length=20, blank=True)
    office_location = models.CharField(max_length=100, blank=True)

    # Preferences
    dark_mode = models.BooleanField(default=False)
    email_notifications = models.BooleanField(default=True)

    def __str__(self):
        return f'Profile for {self.user.username}'

# Signals to automatically create/save profile


@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    if created:
        Profile.objects.get_or_create(user=instance)

@receiver(post_save, sender=User)
def save_user_profile(sender, instance, **kwargs):
    if hasattr(instance, 'profile'):
        instance.profile.save()
