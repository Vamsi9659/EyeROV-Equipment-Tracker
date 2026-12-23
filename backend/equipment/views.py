from rest_framework import viewsets
from .models import Equipment
from .serializers import EquipmentSerializer

from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer


class EquipmentViewSet(viewsets.ModelViewSet):
    queryset = Equipment.objects.all().order_by('-created_at')
    serializer_class = EquipmentSerializer

    def send_equipment_update(self):
        channel_layer = get_channel_layer()

        async_to_sync(channel_layer.group_send)(
            "equipment_updates",
            {
                "type": "equipment_update",
                "message": "equipment_changed",
            }
        )

    def perform_create(self, serializer):
        serializer.save()
        self.send_equipment_update()

    def perform_update(self, serializer):
        serializer.save()
        self.send_equipment_update()

    def perform_destroy(self, instance):
        instance.delete()
        self.send_equipment_update()