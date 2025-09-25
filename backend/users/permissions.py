from rest_framework.permissions import BasePermission, SAFE_METHODS


class HasRole(BasePermission):
    """Checks that the user has one of the roles declared on the view.
    If no required_roles is set, permission is granted.
    """

    def has_permission(self, request, view) -> bool:  
        required = getattr(view, "required_roles", None)
        if not required:
            return True
        user = request.user
        if not user or not user.is_authenticated:
            return False
        if getattr(user, "is_superuser", False) or getattr(user, "role", None) == "ADMIN":
            return True
        return getattr(user, "role", None) in set(required)

