"use client";

import React, { useEffect, useState } from "react";
import {
  Track,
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
  const [isLive, setIsLive] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
    setIsLive(true);
  }, []);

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
      <LiveKitRoom
        serverUrl={serverUrl}
        token={authToken}
        onConnected={() => console.log("Connected to LiveKit room")}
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
