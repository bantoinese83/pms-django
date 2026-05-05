from django.contrib import admin

from .models import AllergyTest, MedicalHistory, Patient, Protocol, VisitLog


class MedicalHistoryInline(admin.StackedInline):
    model = MedicalHistory
    can_delete = False


class AllergyTestInline(admin.TabularInline):
    model = AllergyTest
    extra = 1


class ProtocolInline(admin.TabularInline):
    model = Protocol
    extra = 1


class VisitLogInline(admin.TabularInline):
    model = VisitLog
    extra = 1


@admin.register(Patient)
class PatientAdmin(admin.ModelAdmin):
    list_display = ('first_name', 'last_name', 'clinic', 'status', 'last_visit_date')
    list_filter = ('clinic', 'status', 'gender')
    search_fields = ('first_name', 'last_name', 'email', 'phone')
    inlines = [MedicalHistoryInline, AllergyTestInline, ProtocolInline, VisitLogInline]

    def last_visit_date(self, obj):
        last_visit = obj.visits.first()
        return last_visit.date if last_visit else 'No visits'

    last_visit_date.short_description = 'Last Visit'


@admin.register(AllergyTest)
class AllergyTestAdmin(admin.ModelAdmin):
    list_display = ('patient', 'name', 'category', 'grade', 'date')
    list_filter = ('category', 'grade')


@admin.register(Protocol)
class ProtocolAdmin(admin.ModelAdmin):
    list_display = ('patient', 'name', 'protocol_type', 'start_date')


@admin.register(VisitLog)
class VisitLogAdmin(admin.ModelAdmin):
    list_display = ('patient', 'date', 'title')
    list_filter = ('date',)
