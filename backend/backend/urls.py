
from django.contrib import admin
from django.conf.urls.static import static
from django.urls import path,include
from . import settings

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('accounts.urls')),
    path('api/', include('rooms.urls')),
    
]

# Served unconditionally (not just in DEBUG) since this project has no
# external file storage (e.g. S3) configured for the deployed environment.
urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)