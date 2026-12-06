
from django.urls import path

from .views import (
    donor_list,
    donor_detail,
    blood_group_list,
    blood_group_detail,
    blood_request_list,
    blood_request_detail,
    user_register,
    user_login,
    blood_stock_list,
    blood_stock_detail,
    my_requests,
    get_security_question,
    security_reset_password,
    user_management_list,
    user_status_update,
)

urlpatterns = [

    # DONOR APIs
    path('donors/', donor_list, name='donor_list'),
    path('donors/<int:pk>/', donor_detail, name='donor_detail'),

    # BLOOD GROUP APIs
    path('blood-groups/', blood_group_list, name='blood_group_list'),
    path('blood-groups/<int:pk>/', blood_group_detail, name='blood_group_detail'),

    # BLOOD REQUEST APIs
    path('requests/', blood_request_list, name='blood_request_list'),
    path('requests/<int:pk>/', blood_request_detail, name='blood_request_detail'),

    # USER APIs
    path('users/register/', user_register, name='user_register'),
    path('users/login/', user_login, name='user_login'),
    path('users/management/', user_management_list, name='user_management_list'),
    path('users/management/<int:pk>/status/', user_status_update, name='user_status_update'),

    # MY REQUESTS API
    path('my-requests/', my_requests, name='my_requests'),

    # BLOOD STOCK APIs
    path('blood-stock/', blood_stock_list, name='blood_stock_list'),
    path('blood-stock/<int:pk>/', blood_stock_detail, name='blood_stock_detail'),

    # FORGOT PASSWORD - SECURITY QUESTION APIs
    path('forgot-password/', get_security_question, name='get_security_question'),
    path('reset-password/', security_reset_password, name='security_reset_password'),
]
