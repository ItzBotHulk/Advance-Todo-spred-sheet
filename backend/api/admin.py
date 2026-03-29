from django.contrib import admin
from .models import ActivityLog, Task, TimerSession, CycleEvent

admin.site.register(ActivityLog)
admin.site.register(Task)
admin.site.register(TimerSession)
admin.site.register(CycleEvent)
