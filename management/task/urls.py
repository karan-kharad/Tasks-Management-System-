from django.urls import path
from .views import IndexView, LoginPage, RegisterPage, TaskList, TaskDetail, UserList, UserDetail, LoginView, LogoutView

urlpatterns = [
    path('', IndexView.as_view(), name='index'),
    path('login/', LoginPage.as_view(), name='login-page'),
    path('register/', RegisterPage.as_view(), name='register-page'),
    path('api/tasks/', TaskList.as_view(), name='task-list'),
    path('api/tasks/<int:pk>/', TaskDetail.as_view(), name='task-detail'),
    path('api/users/', UserList.as_view(), name='user-list'),
    path('api/users/<int:pk>/', UserDetail.as_view(), name='user-detail'),
    path('api/login/', LoginView.as_view(), name='login'),
    path('api/logout/', LogoutView.as_view(), name='logout'),
]
