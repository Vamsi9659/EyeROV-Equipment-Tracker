import json
from channels.generic.websocket import AsyncWebsocketConsumer


class EquipmentConsumer(AsyncWebsocketConsumer):

    async def connect(self):
        self.group_name = "equipment_updates"

        await self.channel_layer.group_add(
            self.group_name,
            self.channel_name
        )

        await self.accept()

        print("Equipment WebSocket Connected!")

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(
            self.group_name,
            self.channel_name
        )

        print("Equipment WebSocket Disconnected!")

    async def equipment_update(self, event):
        await self.send(text_data=json.dumps({
            "type": "equipment_update",
            "message": event["message"]
        }))