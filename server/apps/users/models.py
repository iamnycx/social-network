from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    name = models.CharField(max_length=255)
    email = models.EmailField(unique=True)
    dob = models.DateField(null=True)
    # profile = models.ImageField()
    created_at = models.DateField(auto_now_add=True)
