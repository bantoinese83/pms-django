from django.urls import path

from .views import PatientCreateView, PatientListView, patient_detail_fragment

urlpatterns = [
    path('', PatientListView.as_view(), name='patient_list'),
    path('add/', PatientCreateView.as_view(), name='patient_add'),
    path('detail/<int:pk>/', patient_detail_fragment, name='patient_detail_fragment'),
]
