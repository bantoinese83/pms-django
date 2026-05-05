from django.urls import path

from .views import profile_view, test_error

urlpatterns = [
    path('test-error/', test_error, name='test_error'),
    path('profile/', profile_view, name='profile'),
]
