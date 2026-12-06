
from django.contrib import admin
from .models import Donor, BloodGroup, BloodRequest, BloodStock

admin.site.register(Donor)
admin.site.register(BloodGroup)
admin.site.register(BloodRequest)
admin.site.register(BloodStock)
