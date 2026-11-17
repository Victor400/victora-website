import json
from django.contrib.auth import authenticate, login, logout
from django.http import JsonResponse
from django.middleware.csrf import get_token
from django.views.decorators.csrf import (
    csrf_protect,
    ensure_csrf_cookie,
)
from django.views.decorators.http import require_POST
from rest_framework.decorators import (
    api_view,
    authentication_classes,
    permission_classes,
)
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .serializers import UserSerializer

@ensure_csrf_cookie
@api_view(["GET"])
@authentication_classes([])
def csrf_token_view(request):
    return Response({
        "csrfToken": get_token(request),
    })

@csrf_protect
@require_POST
def login_view(request):
    try:
        data = json.loads(request.body or "{}")
    except (json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse(
            {
                "success": False,
                "message": "Invalid JSON request.",
            },
            status=400,
        )

    username = data.get("username")
    password = data.get("password")

    user = authenticate(
        request,
        username=username,
        password=password,
    )

    if user is None:
        return JsonResponse(
            {
                "success": False,
                "message": "Invalid username or password.",
            },
            status=400,
        )

    login(request, user)

    return JsonResponse(
        {
            "success": True,
            "message": "Login successful.",
            "user": UserSerializer(user).data,
        }
    )

@csrf_protect
@require_POST
def logout_view(request):
    logout(request)

    return JsonResponse(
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