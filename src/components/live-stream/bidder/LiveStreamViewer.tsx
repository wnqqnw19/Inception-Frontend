"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Room,
  RoomOptions,
  Track,
  VideoCodec,
  VideoPresets,
} from "livekit-client";
import {
  LiveKitRoom,
  useTracks,
  VideoTrack,
  AudioTrack,
} from "@livekit/components-react";

interface LiveStreamViewerProps {
  serverUrl: string;
  roomToken: string;
  authToken: string;
  roomName: string;
}

const LiveStreamViewer: React.FC<LiveStreamViewerProps> = ({
  serverUrl,
  roomToken,
  authToken,
  roomName,
}) => {
  console.log("Server URL:", serverUrl);
  console.log("RoomToken:", roomToken);
  console.log("Auth Token:", authToken);
  console.log("RoomName:", roomName);

  const [isLive, setIsLive] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [roomInstance, setRoomInstance] = useState<Room | null>(null);

  useEffect(() => {
    if (!isLive) {
      console.error("Viewer attempted to join a non-live stream.");
      return;
    }

    const room = new Room();
    room
      .connect(serverUrl, roomToken)
      .then(() => {
        console.log("Connected to the room.");
        setRoomInstance(room);
      })
      .catch((error) => {
        console.error("Error connecting to room:", error);
      });

    return () => {
      room.disconnect();
    };
  }, [isLive, serverUrl, roomToken]);

  if (isLoading) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-white text-xl">Connecting to live stream...</h2>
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

  if (!roomInstance || isLoading) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-white text-xl">Connecting to live stream...</h2>
      </div>
    );
  }

  return (
    <div className="rounded-xl overflow-hidden aspect-video relative group">
      <LiveKitRoom
        connect={true}
        token={authToken}
        room={roomInstance}
        serverUrl={serverUrl}
        connectOptions={{
          autoSubscribe: true,
        }}
        onDisconnected={() => {
          console.log("Disconnected from the room");
        }}
      >
        <RoomContent />
      </LiveKitRoom>
    </div>
  );
};

const RoomContent = () => {
  const remoteVideoTracks = useTracks([Track.Source.Camera]).filter(
    (t) => t.publication?.isSubscribed && t.publication.track
  );

  console.log("Remote Video Tracks:", remoteVideoTracks);

  const remoteAudioTracks = useTracks([Track.Source.Microphone]).filter(
    (t) => t.publication?.isSubscribed && t.publication.track
  );

  return (
    <>
      {remoteVideoTracks.map((track) => (
        <div key={track.participant.identity} className="relative">
          <VideoTrack
            trackRef={track}
            className="absolute w-full h-full object-cover"
          />
        </div>
      ))}

      {remoteAudioTracks.map((track) => (
        <AudioTrack trackRef={track} key={track.participant.identity} />
      ))}
    </>
  );
};

export default LiveStreamViewer;
