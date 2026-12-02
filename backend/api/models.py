
from django.db import models
from django.contrib.auth.models import User

class Donor(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=15)
    age = models.IntegerField()
    gender = models.CharField(max_length=10)
    blood_group = models.CharField(max_length=5)
    city = models.CharField(max_length=100)
    address = models.TextField()

    def __str__(self):
        return self.name

class BloodRequest(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="blood_requests"
    )

    name = models.CharField(max_length=100)
    mobile = models.CharField(max_length=15)
    blood_group = models.CharField(max_length=5)
    city = models.CharField(max_length=100)
    status = models.CharField(max_length=20, default="Pending")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class BloodGroup(models.Model):
    GROUP_CHOICES = [
        ("A+", "A+"),
        ("A-", "A-"),
        ("B+", "B+"),
        ("B-", "B-"),
        ("AB+", "AB+"),
        ("AB-", "AB-"),
        ("O+", "O+"),
        ("O-", "O-"),
    ]

    group = models.CharField(
        max_length=3,
        choices=GROUP_CHOICES,
        unique=True
    )

    def __str__(self):
        return self.group

class BloodStock(models.Model):
    blood_group = models.CharField(
        max_length=5,
        choices=BloodGroup.GROUP_CHOICES,
        unique=True
    )

    units = models.PositiveIntegerField(default=0)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.blood_group} - {self.units} Units"

# USER SECURITY PROFILE
class UserSecurityProfile(models.Model):

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="security_profile"
    )

    security_question = models.CharField(max_length=255)

    security_answer = models.CharField(max_length=128)

    def __str__(self):
        return self.user.username