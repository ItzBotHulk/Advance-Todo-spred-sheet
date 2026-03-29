from rest_framework import viewsets
from .models import ActivityLog, Task, TimerSession, CycleEvent
from .serializers import ActivityLogSerializer, TaskSerializer, TimerSessionSerializer, CycleEventSerializer

class ActivityLogViewSet(viewsets.ModelViewSet):
    queryset = ActivityLog.objects.all().order_by('-created_at')
    serializer_class = ActivityLogSerializer

class TaskViewSet(viewsets.ModelViewSet):
    queryset = Task.objects.all().order_by('-created_at')
    serializer_class = TaskSerializer

class TimerSessionViewSet(viewsets.ModelViewSet):
    queryset = TimerSession.objects.all().order_by('-completed_at')
    serializer_class = TimerSessionSerializer

class CycleEventViewSet(viewsets.ModelViewSet):
    queryset = CycleEvent.objects.all().order_by('date')
    serializer_class = CycleEventSerializer

