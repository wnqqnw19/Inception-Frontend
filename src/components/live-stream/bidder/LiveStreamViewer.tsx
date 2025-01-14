"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Room,
  Track,
  RemoteParticipant,
  RemoteTrackPublication,
} from "livekit-client";

import StreamBidderControl from "../StreamBidderControl";

interface LiveStreamViewerProps {
  liveKitUrl: string; // LiveKit WebSocket URL
  token: string; 
  roomName: string;
  onShowStream: () => void;
}

const LiveStreamViewer: React.FC<LiveStreamViewerProps> = ({
  liveKitUrl,
//   token,
  roomName,
  onShowStream,
}) => {
  const [isLive, setIsLive] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

    // useEffect(() => {
    //   const connectToRoom = async () => {
    //     const room = new Room();

    //     try {
    //       // Connect to the LiveKit server
    //       await room.connect(liveKitUrl, token);

    //       // Check if the room is live based on the number of participants
    //       setIsLive(room.numParticipants > 0);

    //       // Listen for new participants joining
    //       room.on("participantConnected", (participant: RemoteParticipant) => {
    //         participant.on("trackSubscribed", (track, publication: RemoteTrackPublication) => {
    //           if (track.kind === Track.Kind.Video && videoRef.current) {
    //             track.attach(videoRef.current); // Attach video track to the video element
    //           }
    //         });
    //       });

    //       // Handle existing participants
    //       room.remoteParticipants.forEach((participant) => {
    //         participant.getTrackPublications().forEach((publication) => {
    //           if (publication.isSubscribed && videoRef.current) {
    //             const track = publication.track;
    //             if (track?.kind === Track.Kind.Video) {
    //               track.attach(videoRef.current);
    //             }
    //           }
    //         });
    //       });
    //     } catch (error) {
    //       console.error("Failed to connect to LiveKit room:", error);
    //       setIsLive(false);
    //     } finally {
    //       setIsLoading(false);
    //     }

    //     // Cleanup when the component unmounts
    //     return () => {
    //       room.disconnect();
    //     };
    //   };

    //   connectToRoom();
    // }, [liveKitUrl, token]);

    // if (isLoading) {
    //   return (
    //     <div className="text-center mt-10">
    //       <h2>Connecting to live stream...</h2>
    //     </div>
    //   );
    // }

    // if (!isLive) {
    //   return (
    //     <div className="text-center mt-10">
    //       <h2>The live stream is not active yet.</h2>
    //     </div>
    //   );
    // }

  return (
    <div className="rounded-xl overflow-hidden aspect-video relative group">
      <video
        ref={videoRef}
        // autoPlay
        // playsInline
        // controls
        className="w-full h-full object-contain"
        style={{ backgroundColor: "#1a1919", width: "100%", height: "570px" }}
        onError={(e) => console.error("Video playback error:", e)}
      >
        {/* Your browser does not support the video tag. */}
      </video>
      <StreamBidderControl progress={70} onShowStream={onShowStream}/>
    </div>
  );
};

export default LiveStreamViewer;
