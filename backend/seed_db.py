import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from api.models import ActivityLog, Task, TimerSession, CycleEvent
import datetime
from django.utils import timezone

# Clear existing logs
ActivityLog.objects.all().delete()
Task.objects.all().delete()

# Seed ActivityLogs for Day.jsx
ActivityLog.objects.create(time=datetime.time(8, 0), title="SYSTEM INITIALIZATION & PLANNING", description="Define core architectural pillars for the quarterly review.", status="COMPLETE", velocity=1.2)
ActivityLog.objects.create(time=datetime.time(10, 30), title="CAD DRAFTING: SECTOR 7G MODULES", description="High-density technical drafting.", status="ACTIVE", velocity=0.9)
ActivityLog.objects.create(time=datetime.time(13, 15), title="STAKEHOLDER SYNC: INFRASTRUCTURE", description="Coordinate with structural engineers.", status="QUEUED", velocity=1.0)
ActivityLog.objects.create(time=datetime.time(15, 0), title="CRITICAL: BUDGETARY LEDGER RECONCILIATION", description="Precision math required.", status="PRIORITY", velocity=2.4)

# Seed Tasks for Week.jsx
Task.objects.create(title="Client Sync at 10AM", status="pending", date="2026-09-01")
Task.objects.create(title="Deploy Ledger 2.0", status="completed", date="2026-09-04")
Task.objects.create(title="Database Architecture Review", status="pending", date="2026-09-02")
Task.objects.create(title="Sprint Refinement", status="pending", date="2026-09-03")

print("Database successfully seeded with realistic mock data!")
