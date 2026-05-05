from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.shortcuts import redirect, render

from .forms import ProfileUpdateForm, UserUpdateForm


def test_error(request):
    """View to test the ErrorTrackingMiddleware"""
    raise Exception('This is a test server error for logging verification.')


@login_required
def profile_view(request):
    """
    Displays and handles updates for the user profile.
    Supports standard and HTMX requests.
    """
    from .models import Profile

    profile, created = Profile.objects.get_or_create(user=request.user)

    if request.method == 'POST':
        u_form = UserUpdateForm(request.POST, instance=request.user)
        p_form = ProfileUpdateForm(request.POST, request.FILES, instance=profile)

        if u_form.is_valid() and p_form.is_valid():
            u_form.save()
            p_form.save()
            messages.success(request, 'Your profile has been updated successfully.')
            return redirect('profile')
    else:
        u_form = UserUpdateForm(instance=request.user)
        p_form = ProfileUpdateForm(instance=profile)

    context = {
        'u_form': u_form,
        'p_form': p_form,
    }

    if request.headers.get('HX-Request'):
        return render(request, 'core/profile_content.html', context)
    return render(request, 'core/profile.html', context)
