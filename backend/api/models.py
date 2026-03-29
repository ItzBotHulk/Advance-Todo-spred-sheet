from django.db import models
from django.utils import timezone

class ActivityLog(models.Model):
    STATUS_CHOICES = [
        ('COMPLETE', 'Complete'),
        ('ACTIVE', 'Active'),
        ('QUEUED', 'Queued'),
        ('PRIORITY', 'Priority'),
    ]
    
    time = models.TimeField(default=timezone.now)
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True, null=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='QUEUED')
    velocity = models.DecimalField(max_digits=3, decimal_places=1, default=1.0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.time.strftime('%H:%M')} - {self.title}"


class Task(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('completed', 'Completed'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True, null=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    assigned_to = models.IntegerField(null=True, blank=True) # ID of user if multi-tenant
    date = models.DateField(default=timezone.now)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.title


class TimerSession(models.Model):
    SESSION_TYPES = [
        ('focus', 'Focus Mode'),
        ('standard', 'Standard Timer'),
    ]
    
    session_type = models.CharField(max_length=20, choices=SESSION_TYPES, default='standard')
    duration_minutes = models.IntegerField(default=0)
    date = models.DateField(default=timezone.now)
    completed_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.session_type} - {self.duration_minutes}m on {self.date}"


class CycleEvent(models.Model):
    date = models.DateField()
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True, null=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.date} - {self.title}"
