from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User, Subject, Profile, Session, Resource, Progress, Review


@admin.register(User)
class TutoraUserAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (
        ('Rôle', {'fields': ('is_tutor', 'is_student')}),
    )


admin.site.register(Subject)
admin.site.register(Profile)
admin.site.register(Session)
admin.site.register(Resource)
admin.site.register(Progress)
admin.site.register(Review)
