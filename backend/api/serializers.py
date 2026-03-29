from rest_framework import serializers
from .models import ActivityLog, Task, TimerSession, CycleEvent

class ActivityLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = ActivityLog
        fields = '__all__'


class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = '__all__'


class TimerSessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = TimerSession
        fields = '__all__'


class CycleEventSerializer(serializers.ModelSerializer):
    class Meta:
        model = CycleEvent
        fields = '__all__'
