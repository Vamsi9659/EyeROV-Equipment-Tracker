const connectEquipmentWebSocket = (onUpdate) => {
    const socket = new WebSocket("ws://127.0.0.1:8000/ws/equipment/");

    socket.onopen = () => {
        console.log("Equipment WebSocket Connected!");
    };

    socket.onmessage = (event) => {
        const data = JSON.parse(event.data);

        if (data.type === "equipment_update") {
            console.log("Equipment Updated!");
            onUpdate();
        }
    };

    socket.onerror = (error) => {
        console.log("WebSocket Error:", error);
    };

    socket.onclose = () => {
        console.log("WebSocket Disconnected!");
    };

    return socket;
};

export default connectEquipmentWebSocket;