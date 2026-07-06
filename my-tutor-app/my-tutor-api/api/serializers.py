from rest_framework import serializers
from .models import User, Subject, Profile, Session, Resource, Progress, Review

# User Serializer
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'is_tutor', 'is_student']


# Registration Serializer
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'password', 'is_tutor', 'is_student']

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


# Subject Serializer
class SubjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subject
        fields = '__all__'


# Profile Serializer
class ProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    subjects = SubjectSerializer(many=True, read_only=True)
    subject_ids = serializers.PrimaryKeyRelatedField(
        queryset=Subject.objects.all(), many=True, write_only=True,
        source='subjects', required=False,
    )

    class Meta:
        model = Profile
        fields = '__all__'


# Session Serializer
class SessionSerializer(serializers.ModelSerializer):
    # Nested, read-only views of the related records for display purposes.
    tutor_detail = UserSerializer(source='tutor', read_only=True)
    student_detail = UserSerializer(source='student', read_only=True)
    subject_detail = SubjectSerializer(source='subject', read_only=True)

    class Meta:
        model = Session
        fields = '__all__'
        # Set from request.user in SessionViewSet.perform_create, not client-supplied.
        read_only_fields = ['student']


# Resource Serializer
class ResourceSerializer(serializers.ModelSerializer):
    subject_detail = SubjectSerializer(source='subject', read_only=True)
    uploaded_by_detail = UserSerializer(source='uploaded_by', read_only=True)

    class Meta:
        model = Resource
        fields = '__all__'
        # Set from request.user in ResourceViewSet.perform_create, not client-supplied.
        read_only_fields = ['uploaded_by']


# Progress Serializer
class ProgressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Progress
        fields = '__all__'


# Review Serializer
class ReviewSerializer(serializers.ModelSerializer):
    # Set from the session's participants in ReviewViewSet.perform_create; nested for display.
    student = UserSerializer(read_only=True)

    class Meta:
        model = Review
        fields = '__all__'
        read_only_fields = ['tutor']
