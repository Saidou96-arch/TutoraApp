from django.db.models import Q
from rest_framework import permissions, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import PermissionDenied, ValidationError
from rest_framework.response import Response

from .models import User, Subject, Profile, Session, Resource, Progress, Review
from .permissions import IsOwnerOrReadOnly, IsSessionParticipant, IsStudent, IsTutor
from .serializers import (
    UserSerializer, SubjectSerializer, ProfileSerializer,
    SessionSerializer, ResourceSerializer, ProgressSerializer,
    ReviewSerializer
)


# User API
class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer


# Subject API
class SubjectViewSet(viewsets.ModelViewSet):
    queryset = Subject.objects.all()
    serializer_class = SubjectSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]


# Profile API (the current user's own profile)
class ProfileViewSet(viewsets.ModelViewSet):
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=False, methods=['get'])
    def me(self, request):
        profile = Profile.objects.get(user=request.user)
        return Response(ProfileSerializer(profile).data)


# Tutor directory API (read-mostly view over tutor profiles)
class TutorViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Profile.objects.filter(user__is_tutor=True)
    serializer_class = ProfileSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(user__username__icontains=search) | Q(subjects__name__icontains=search)
            ).distinct()
        return queryset

    @action(detail=True, methods=['get'])
    def reviews(self, request, pk=None):
        reviews = Review.objects.filter(tutor_id=pk)
        return Response(ReviewSerializer(reviews, many=True).data)


# Session API
class SessionViewSet(viewsets.ModelViewSet):
    serializer_class = SessionSerializer

    def get_queryset(self):
        user = self.request.user
        return Session.objects.filter(Q(tutor=user) | Q(student=user))

    def get_permissions(self):
        if self.action in ['retrieve', 'update', 'partial_update', 'destroy', 'confirm', 'cancel']:
            return [permissions.IsAuthenticated(), IsSessionParticipant()]
        if self.action == 'create':
            return [permissions.IsAuthenticated(), IsStudent()]
        return [permissions.IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(student=self.request.user)

    @action(detail=True, methods=['post'])
    def confirm(self, request, pk=None):
        session = self.get_object()
        if request.user != session.tutor:
            raise PermissionDenied("Seul le tuteur peut confirmer la session.")
        session.status = 'CONFIRMED'
        meeting_url = request.data.get('meeting_url')
        if meeting_url:
            session.meeting_url = meeting_url
        session.save()
        return Response(SessionSerializer(session).data)

    @action(detail=True, methods=['post'])
    def cancel(self, request, pk=None):
        session = self.get_object()
        session.status = 'CANCELED'
        session.save()
        return Response(SessionSerializer(session).data)


# Resource API
class ResourceViewSet(viewsets.ModelViewSet):
    queryset = Resource.objects.all()
    serializer_class = ResourceSerializer

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [permissions.IsAuthenticated(), IsTutor()]
        return [permissions.IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(uploaded_by=self.request.user)


# Progress API
class ProgressViewSet(viewsets.ModelViewSet):
    serializer_class = ProgressSerializer

    def get_queryset(self):
        user = self.request.user
        if user.is_student:
            return Progress.objects.filter(student=user)
        return Progress.objects.all()

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [permissions.IsAuthenticated(), IsTutor()]
        return [permissions.IsAuthenticated()]


# Review API
class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.all()
    serializer_class = ReviewSerializer

    def get_permissions(self):
        if self.action == 'create':
            return [permissions.IsAuthenticated(), IsStudent()]
        return [permissions.IsAuthenticated()]

    def perform_create(self, serializer):
        session = serializer.validated_data.get('session')
        user = self.request.user
        if session.student != user:
            raise ValidationError("Vous ne pouvez évaluer que vos propres sessions.")
        if session.status != 'COMPLETED':
            raise ValidationError("La session doit être terminée avant de laisser un avis.")
        serializer.save(student=user, tutor=session.tutor)
