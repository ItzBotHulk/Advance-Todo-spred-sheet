from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ActivityLogViewSet, TaskViewSet, TimerSessionViewSet, CycleEventViewSet

router = DefaultRouter()
router.register(r'activity_logs', ActivityLogViewSet)
router.register(r'tasks', TaskViewSet)
router.register(r'sessions', TimerSessionViewSet)
router.register(r'cycles', CycleEventViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
