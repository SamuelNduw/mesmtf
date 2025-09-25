from django.contrib.auth import get_user_model
from rest_framework import serializers

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "role",
        ]
        read_only_fields = ["id", "role"]


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    role = serializers.ChoiceField(choices=User._meta.get_field("role").choices, required=False)

    class Meta:
        model = User
        fields = [
            "username",
            "email",
            "password",
            "first_name",
            "last_name",
            "role",
        ]

    def create(self, validated_data):
        # Role assignment security: only allow non-admins to register as PATIENT
        request = self.context.get("request")
        role = validated_data.pop("role", None)
        password = validated_data.pop("password")

        if request and request.user.is_authenticated and (
            request.user.is_superuser or getattr(request.user, "role", None) == "ADMIN"
        ):
            # Admins can set any role
            pass
        else:
            # Public signup or non-admin staff => force PATIENT
            role = User.Roles.PATIENT

        user = User(**validated_data)
        if role:
            user.role = role
        user.set_password(password)
        user.save()
        return user
