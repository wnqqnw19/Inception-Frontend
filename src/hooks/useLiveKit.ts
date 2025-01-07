import { useState, useEffect } from "react";
import { Room } from "livekit-client";

export const useLiveKit = (serverUrl: string, token: string) => {
  const [room, setRoom] = useState<Room | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const joinRoom = async () => {
      try {
        const liveKitRoom = new Room();
        await liveKitRoom.connect(serverUrl, token);

        liveKitRoom.on("participantConnected", (participant) => {
          console.log("Participant connected:", participant.identity);
        });

        liveKitRoom.on("participantDisconnected", (participant) => {
          console.log("Participant disconnected:", participant.identity);
        });
      } catch (err: any) {
        setError((err as Error).message);
      }
    };

    if (token) {
      joinRoom();
    }

    return () => {
      room?.disconnect();
    };
  }, [serverUrl, token]);

  return { room, error };
};
