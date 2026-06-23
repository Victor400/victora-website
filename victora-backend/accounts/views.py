from django.contrib.auth import authenticate, login, logout
from django.views.decorators.csrf import csrf_exempt

from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .serializers import UserSerializer


@csrf_exempt
@api_view(["POST"])
def login_view(request):
    username = request.data.get("username")
    password = request.data.get("password")

    user = authenticate(
        request,
        username=username,
        password=password,
    )

    if user is None:
        return Response(
            {
                "success": False,
                "message": "Invalid username or password.",
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

    login(request, user)

    return Response(
        {
            "success": True,
            "message": "Login successful.",
            "user": UserSerializer(user).data,
        }
    )


@csrf_exempt
@api_view(["POST"])
def logout_view(request):
    logout(request)

    return Response(
        {
            "success": True,
            "message": "Logout successful.",
        }
    )


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def current_user_view(request):
    return Response(
        {
            "success": True,
            "user": UserSerializer(request.user).data,
        }
    )