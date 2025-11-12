from django.urls import path
from . import views
from .views import MyTokenObtainPairView
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('token/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('create-test-user/', views.create_test_user, name='create_test_user'),
    path('users', views.get_user, name='get_user'),
    path('users/upsert', views.upsert_user, name='upsert_user'),
    path('users/list', views.list_users, name='list_users'),
]