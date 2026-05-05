from django.urls import path

from .views import DashboardView, ReportingView

urlpatterns = [
    path('', DashboardView.as_view(), name='dashboard'),
    path('reporting/', ReportingView.as_view(), name='reporting'),
]
