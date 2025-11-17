from django.db import models
from django.conf import settings

class Post(models.Model):
    title = models.CharField(max_length=255)
    caption = models.CharField(max_length=255)
    # picture = models.ImageField()
    likes = models.IntegerField(default=0)
    dislikes = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    author = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
