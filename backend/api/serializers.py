
from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth.hashers import make_password
from django.db import transaction

from .models import (
    Donor,
    BloodGroup,
    BloodRequest,
    BloodStock,
    UserSecurityProfile
)


class DonorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Donor
        fields = '__all__'


class BloodGroupSerializer(serializers.ModelSerializer):
    class Meta:
        model = BloodGroup
        fields = '__all__'


class BloodRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = BloodRequest
        fields = '__all__'


class UserRegistrationSerializer(serializers.ModelSerializer):

    security_question = serializers.CharField(
        write_only=True,
        required=True
    )

    security_answer = serializers.CharField(
        write_only=True,
        required=True
    )

    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'email',
            'password',
            'security_question',
            'security_answer'
        ]

        extra_kwargs = {
            'password': {'write_only': True}
        }

    @transaction.atomic
    def create(self, validated_data):

        security_question = validated_data.pop('security_question')
        security_answer = validated_data.pop('security_answer')

        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )

        UserSecurityProfile.objects.create(
            user=user,
            security_question=security_question,
            security_answer=make_password(
                security_answer.strip().casefold()
            )
        )

        return user


class BloodStockSerializer(serializers.ModelSerializer):
    class Meta:
        model = BloodStock
        fields = '__all__'
