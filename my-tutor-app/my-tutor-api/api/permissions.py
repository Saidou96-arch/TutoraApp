from rest_framework import permissions

class IsOwnerOrReadOnly(permissions.BasePermission):
    """
    Custom permission to only allow owners of an object to edit it.
    """

    def has_object_permission(self, request, view, obj):
        # Read permissions are allowed to any request,
        # so we'll always allow GET, HEAD or OPTIONS requests.
        if request.method in permissions.SAFE_METHODS:
            return True

        # Write permissions are only allowed to the owner of the snippet.
        return obj.user == request.user

class IsTutor(permissions.BasePermission):
    """
    Allows access only to tutor users.
    """

    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and request.user.is_tutor

class IsStudent(permissions.BasePermission):
    """
    Allows access only to student users.
    """

    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and request.user.is_student

class IsSessionParticipant(permissions.BasePermission):
    """
    Allows access only to the tutor or student involved in the session.
    """

    def has_object_permission(self, request, view, obj):
        return obj.tutor == request.user or obj.student == request.user
