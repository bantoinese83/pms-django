import datetime

from django import forms

from .models import Patient


class PatientForm(forms.ModelForm):
    """
    Highly customized ModelForm for Patient registration.
    Includes accessibility enhancements and modern input widgets.
    """

    class Meta:
        model = Patient
        fields = [
            'first_name',
            'last_name',
            'dob',
            'gender',
            'clinic',
            'condition',
            'insurance_id',
            'phone',
            'email',
            'physician',
        ]
        widgets = {
            'dob': forms.DateInput(attrs={'type': 'date', 'class': 'form-input'}),
            'first_name': forms.TextInput(
                attrs={'placeholder': 'e.g. John', 'class': 'form-input'}
            ),
            'last_name': forms.TextInput(attrs={'placeholder': 'e.g. Doe', 'class': 'form-input'}),
            'gender': forms.Select(attrs={'class': 'form-input'}),
            'clinic': forms.Select(attrs={'class': 'form-input'}),
            'condition': forms.TextInput(
                attrs={'placeholder': 'Primary diagnosis', 'class': 'form-input'}
            ),
            'insurance_id': forms.TextInput(
                attrs={'placeholder': 'Policy #', 'class': 'form-input'}
            ),
            'phone': forms.TextInput(
                attrs={'placeholder': '(555) 000-0000', 'class': 'form-input'}
            ),
            'email': forms.EmailInput(
                attrs={'placeholder': 'john@example.com', 'class': 'form-input'}
            ),
            'physician': forms.TextInput(
                attrs={'placeholder': 'Referring MD', 'class': 'form-input'}
            ),
        }

    def clean_dob(self):
        dob = self.cleaned_data.get('dob')
        if dob and dob > datetime.date.today():
            raise forms.ValidationError('Date of birth cannot be in the future.')
        return dob
