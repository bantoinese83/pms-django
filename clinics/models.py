from django.db import models


class Clinic(models.Model):
    name = models.CharField(max_length=100)
    address = models.TextField(blank=True)
    phone = models.CharField(max_length=20, blank=True)
    color_code = models.CharField(
        max_length=7, default='#1a4a6b', help_text='Hex color code for UI'
    )

    class Meta:
        verbose_name = 'Clinic'
        verbose_name_plural = 'Clinics'
        ordering = ['name']

    def __str__(self):
        return self.name
