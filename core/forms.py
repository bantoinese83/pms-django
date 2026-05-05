from django import forms

from .models import Profile, User


class UserUpdateForm(forms.ModelForm):
    class Meta:
        model = User
        fields = ['first_name', 'last_name', 'email', 'title']

class ProfileUpdateForm(forms.ModelForm):
    class Meta:
        model = Profile
        fields = ['avatar', 'specialty', 'department', 'bio', 'phone_number', 'office_location', 'dark_mode', 'email_notifications']
        widgets = {
            'bio': forms.Textarea(attrs={'rows': 3}),
        }
