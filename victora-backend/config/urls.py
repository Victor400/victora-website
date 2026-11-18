
"""
URL configuration for config project.
"""

from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

from .views import health_check


urlpatterns = [
    # Health check
    path("health/", health_check, name="health-check"),

    # Django Admin
    path("admin/", admin.site.urls),

    # API Routes
    path("api/", include("leads.urls")),
    path("api/auth/", include("accounts.urls")),
]

# Serve static files during development
if settings.DEBUG:
    urlpatterns += static(
        settings.STATIC_URL,
        document_root=settings.STATIC_ROOT,
    )
