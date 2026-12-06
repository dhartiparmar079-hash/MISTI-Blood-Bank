
from django.shortcuts import get_object_or_404
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.contrib.auth.hashers import check_password
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError

from rest_framework.decorators import (
    api_view,
    authentication_classes,
    permission_classes
)
from rest_framework.response import Response
from rest_framework.authentication import TokenAuthentication
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.authtoken.models import Token

from .models import (
    Donor,
    BloodGroup,
    BloodRequest,
    BloodStock,
    UserSecurityProfile
)

from .serializers import (
    DonorSerializer,
    BloodGroupSerializer,
    BloodRequestSerializer,
    UserRegistrationSerializer,
    BloodStockSerializer
)


# DONOR LIST API
@api_view(['GET', 'POST'])
def donor_list(request):

    if request.method == 'GET':
        donors = Donor.objects.all()
        serializer = DonorSerializer(donors, many=True)
        return Response(serializer.data)

    serializer = DonorSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)

    return Response(serializer.errors, status=400)


# DONOR DETAIL API
@api_view(['GET', 'PUT', 'PATCH', 'DELETE'])
def donor_detail(request, pk):

    donor = get_object_or_404(Donor, pk=pk)

    if request.method == 'GET':
        serializer = DonorSerializer(donor)
        return Response(serializer.data)

    if request.method in ['PUT', 'PATCH']:
        serializer = DonorSerializer(
            donor,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors, status=400)

    donor.delete()

    return Response({
        "message": "Donor Deleted Successfully"
    })


# BLOOD GROUP LIST API
@api_view(['GET', 'POST'])
def blood_group_list(request):

    if request.method == 'GET':
        groups = BloodGroup.objects.all()
        serializer = BloodGroupSerializer(groups, many=True)
        return Response(serializer.data)

    serializer = BloodGroupSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)

    return Response(serializer.errors, status=400)


# BLOOD GROUP DETAIL API
@api_view(['GET', 'PUT', 'DELETE'])
def blood_group_detail(request, pk):

    group = get_object_or_404(BloodGroup, pk=pk)

    if request.method == 'GET':
        serializer = BloodGroupSerializer(group)
        return Response(serializer.data)

    if request.method == 'PUT':
        serializer = BloodGroupSerializer(
            group,
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors, status=400)

    group.delete()

    return Response({
        "message": "Blood Group Deleted Successfully"
    })


# BLOOD REQUEST LIST API
@api_view(['GET', 'POST'])
def blood_request_list(request):

    if request.method == 'GET':
        requests = BloodRequest.objects.all().order_by('-id')
        serializer = BloodRequestSerializer(requests, many=True)
        return Response(serializer.data)

    serializer = BloodRequestSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)

    return Response(serializer.errors, status=400)


# BLOOD REQUEST DETAIL API
@api_view(['GET', 'PATCH', 'DELETE'])
def blood_request_detail(request, pk):

    blood_request = get_object_or_404(BloodRequest, pk=pk)

    if request.method == 'GET':
        serializer = BloodRequestSerializer(blood_request)
        return Response(serializer.data)

    if request.method == 'PATCH':
        serializer = BloodRequestSerializer(
            blood_request,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors, status=400)

    blood_request.delete()

    return Response({
        "message": "Blood Request Deleted Successfully"
    })


# USER REGISTRATION API
@api_view(['POST'])
def user_register(request):

    serializer = UserRegistrationSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)

    return Response(serializer.errors, status=400)


# USER LOGIN API
@api_view(['POST'])
def user_login(request):

    username = request.data.get('username', '').strip()
    password = request.data.get('password', '')

    if not username or not password:
        return Response({
            "message": "Username and Password are required"
        }, status=400)

    user = authenticate(
        request,
        username=username,
        password=password
    )

    if user is None:
        return Response({
            "message": "Invalid Username or Password"
        }, status=400)

    if not user.is_active:
        return Response({
            "message": "This account is inactive"
        }, status=403)

    token, created = Token.objects.get_or_create(user=user)

    return Response({
        "message": "Login Successful",
        "token": token.key,
        "user": {
            "id": user.id,
            "username": user.username,
            "name": user.username,
            "email": user.email,
            "is_staff": user.is_staff,
            "is_superuser": user.is_superuser,
            "role": (
                "admin"
                if user.is_staff or user.is_superuser
                else "user"
            )
        }
    })


# BLOOD STOCK LIST API
@api_view(['GET', 'POST'])
def blood_stock_list(request):

    if request.method == 'GET':
        stocks = BloodStock.objects.all().order_by('blood_group')
        serializer = BloodStockSerializer(stocks, many=True)
        return Response(serializer.data)

    serializer = BloodStockSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)

    return Response(serializer.errors, status=400)


# BLOOD STOCK DETAIL API
@api_view(['GET', 'PUT', 'DELETE'])
def blood_stock_detail(request, pk):

    stock = get_object_or_404(BloodStock, pk=pk)

    if request.method == 'GET':
        serializer = BloodStockSerializer(stock)
        return Response(serializer.data)

    if request.method == 'PUT':
        serializer = BloodStockSerializer(
            stock,
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors, status=400)

    stock.delete()

    return Response({
        "message": "Blood Stock Deleted Successfully"
    })


# MY REQUESTS API
@api_view(['GET', 'POST'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def my_requests(request):

    if request.method == 'GET':
        requests = BloodRequest.objects.filter(
            user=request.user
        ).order_by('-id')

        serializer = BloodRequestSerializer(
            requests,
            many=True
        )

        return Response(serializer.data)

    serializer = BloodRequestSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save(user=request.user)
        return Response(serializer.data, status=201)

    return Response(serializer.errors, status=400)


# FORGOT PASSWORD - GET SECURITY QUESTION
@api_view(['POST'])
def get_security_question(request):

    username = request.data.get('username', '').strip()

    user = User.objects.filter(
        username__iexact=username
    ).first()

    if not user:
        return Response({
            "message": "User not found"
        }, status=404)

    profile = UserSecurityProfile.objects.filter(
        user=user
    ).first()

    if not profile:
        return Response({
            "message": "Security question not set"
        }, status=404)

    return Response({
        "security_question": profile.security_question
    })


# FORGOT PASSWORD - RESET PASSWORD
@api_view(['POST'])
def security_reset_password(request):

    username = request.data.get('username', '').strip()
    answer = request.data.get('security_answer', '').strip()
    new_password = request.data.get('new_password', '')
    confirm_password = request.data.get('confirm_password', '')

    if not username or not answer or not new_password or not confirm_password:
        return Response({
            "message": "All fields are required"
        }, status=400)

    if new_password != confirm_password:
        return Response({
            "message": "Passwords do not match"
        }, status=400)

    user = User.objects.filter(
        username__iexact=username
    ).first()

    if not user:
        return Response({
            "message": "Invalid username or answer"
        }, status=400)

    profile = UserSecurityProfile.objects.filter(
        user=user
    ).first()

    if not profile or not check_password(
        answer.casefold(),
        profile.security_answer
    ):
        return Response({
            "message": "Invalid username or answer"
        }, status=400)

    try:
        validate_password(new_password, user)

    except ValidationError as error:
        return Response({
            "message": error.messages
        }, status=400)

    user.set_password(new_password)
    user.save()

    Token.objects.filter(user=user).delete()

    return Response({
        "message": "Password reset successfully"
    })


# USER MANAGEMENT API - ADMIN ONLY
@api_view(['GET'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAdminUser])
def user_management_list(request):

    users = User.objects.all().order_by('-id')

    user_data = []

    for user in users:
        user_data.append({
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "is_staff": user.is_staff,
            "is_superuser": user.is_superuser,
            "is_active": user.is_active,
        })

    return Response(user_data)


# USER ACTIVATE / DEACTIVATE API - ADMIN ONLY
@api_view(['PATCH'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAdminUser])
def user_status_update(request, pk):

    user = get_object_or_404(User, pk=pk)

    # Prevent changing own account
    if user.id == request.user.id:
        return Response({
            "message": "You cannot change your own account status"
        }, status=403)

    # Protect all admin accounts
    if user.is_staff or user.is_superuser:
        return Response({
            "message": "Admin accounts cannot be deactivated here"
        }, status=403)

    is_active = request.data.get('is_active')

    if not isinstance(is_active, bool):
        return Response({
            "message": "is_active must be true or false"
        }, status=400)

    user.is_active = is_active
    user.save(update_fields=['is_active'])

    return Response({
        "message": (
            "User activated successfully"
            if is_active
            else "User deactivated successfully"
        ),
        "id": user.id,
        "username": user.username,
        "is_active": user.is_active
    })
