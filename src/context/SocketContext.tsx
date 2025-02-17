// SocketContext.js
import React, {
  createContext,
  useState,
  useEffect,
  ReactNode,
  useContext,
} from "react";
import { Socket } from "socket.io-client";
import io from "socket.io-client";

export const SocketContext = createContext<{
  socket: Socket | null;
  isSocketConnected: boolean;
}>({
  socket: null,
  isSocketConnected: false,
});

interface SocketProviderProps {
  children: ReactNode;
  socketServerUrl: string;
}

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (context === undefined) {
    throw new Error("useSocket must be used within a SocketProvider");
  }
  return context;
};

const SocketProvider: React.FC<SocketProviderProps> = ({
  children,
  socketServerUrl,
}) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isSocketConnected, setIsSocketConnected] = useState(false);

  useEffect(() => {
    const newSocket = io(socketServerUrl, {
      transports: ["websocket"],
      extraHeaders: {
        "ngrok-skip-browser-warning": "69420",
      },
    });

    newSocket.on("connect", () => {
      console.log("Connected to WebSocket server:", newSocket.id);
      setSocket(newSocket);
      setIsSocketConnected(true);
    });

    newSocket.on("disconnect", () => {
      console.log("Disconnected from WebSocket server");
      setIsSocketConnected(false);
    });

    return () => {
      newSocket.disconnect();
    };
  }, [socketServerUrl]);

  return (
    <SocketContext.Provider value={{ socket, isSocketConnected }}>
      {children}
    </SocketContext.Provider>
  );
};

export default SocketProvider;
