from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .auth_views import LoginView, RegisterView
from .views import (
    UserViewSet, SubjectViewSet, ProfileViewSet, TutorViewSet,
    SessionViewSet, ResourceViewSet, ProgressViewSet, ReviewViewSet
)

router = DefaultRouter()
router.register('users', UserViewSet)
router.register('subjects', SubjectViewSet)
router.register('profiles', ProfileViewSet)
router.register('tutors', TutorViewSet, basename='tutor')
router.register('sessions', SessionViewSet, basename='session')
router.register('resources', ResourceViewSet)
router.register('progress', ProgressViewSet, basename='progress')
router.register('reviews', ReviewViewSet)

urlpatterns = [
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('auth/login/', LoginView.as_view(), name='login'),
    path('', include(router.urls)),
]
