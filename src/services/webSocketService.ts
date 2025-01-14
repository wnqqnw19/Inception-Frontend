import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export const connectToWebSocket = (serverUrl: string) => {
  if (!socket) {
    socket = io(serverUrl, {
      transports: ["websocket"],
    });

    socket.on("connect", () => {
      console.log("Connected to WebSocket server:", socket?.id);
    });

    socket.on(
      "liveStatusUpdate",
      (data: { isLive: boolean; roomName?: string }) => {
        if (data.isLive) {
          console.log(`Live video started in room: ${data.roomName}`);
          return data.roomName;
        } else {
          console.log("Live video has ended.");
        }
      }
    );

    // socket.on("isLiveRoomName", (message: string) => {
    //   console.log(message);
    //   return message;
    // });

    socket.on("roomJoined", (message: string) => {
      console.log(message);
    });

    socket.on("connect_error", (err) => {
      console.error("WebSocket Connection Error:", err);
    });

    socket.on("disconnect", () => {
      console.log("Disconnected from WebSocket server");
    });
  }
};

export const createdRoom = (roomName: string) => {
  if (socket) {
    socket.emit("createdRoom", roomName);
  } else {
    console.error("WebSocket is not connected");
  }
};

export const getRoomName = () => {
  if (socket) {
  } else {
    console.error("WebSocket is not connected");
  }
};

export const disconnectWebSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
    console.log("WebSocket disconnected");
  }
};
