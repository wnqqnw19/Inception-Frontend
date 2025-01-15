"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Room,
  Track,
  RemoteParticipant,
  RemoteTrackPublication,
} from "livekit-client";
import { LiveKitRoom } from "@livekit/components-react";

import StreamBidderControl from "../StreamBidderControl";

interface LiveStreamViewerProps {
  serverUrl: string; // LiveKit WebSocket URL
  token: string;
  roomName: string;
  onShowStream: () => void;
}

const LiveStreamViewer: React.FC<LiveStreamViewerProps> = ({
  serverUrl,
  token,
  roomName,
  onShowStream,
}) => {
  const [isLive, setIsLive] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  console.log("serverUrl: ", serverUrl);
  console.log("token:", token);

  useEffect(() => {
    const connectToRoom = async () => {
      const room = new Room();

      try {
        await room.connect(serverUrl, token);

        setIsLive(room.numParticipants > 0);

        room.on("participantConnected", (participant: RemoteParticipant) => {
          participant.on(
            "trackSubscribed",
            (track, publication: RemoteTrackPublication) => {
              if (track.kind === Track.Kind.Video && videoRef.current) {
                track.attach(videoRef.current);
              }
            }
          );
        });

        room.remoteParticipants.forEach((participant) => {
          participant.getTrackPublications().forEach((publication) => {
            if (publication.isSubscribed && videoRef.current) {
              const track = publication.track;
              if (track?.kind === Track.Kind.Video) {
                track.attach(videoRef.current);
              }
            }
          });
        });
      } catch (error) {
        console.error("Failed to connect to LiveKit room:", error);
        setIsLive(false);
      } finally {
        setIsLoading(false);
      }

      return () => {
        room.disconnect();
      };
    };

    connectToRoom();
  }, [serverUrl, token]);

  if (isLoading) {
    return (
      <div className="text-center mt-10">
        <h2>Connecting to live stream...</h2>
      </div>
    );
  }

  if (!isLive) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-white text-xl">
          The live stream is not active yet.
        </h2>
      </div>
    );
  }

  return (
    <div className="rounded-xl overflow-hidden aspect-video relative group">
      <LiveKitRoom serverUrl={serverUrl} token={token}>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          controls
          className="w-full h-full object-contain"
          style={{ backgroundColor: "#1a1919", width: "100%", height: "570px" }}
          onError={(e) => console.error("Video playback error:", e)}
        />
      </LiveKitRoom>
      {/* <StreamBidderControl progress={70} onShowStream={onShowStream} /> */}
    </div>
  );
};

export default LiveStreamViewer;
