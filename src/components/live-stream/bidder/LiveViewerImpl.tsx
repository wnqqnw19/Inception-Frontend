"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import { toast, ToastContainer } from "react-toastify";
import {
  VideoTrack,
  useTracks,
  LiveKitRoom,
  TrackReference,
} from "@livekit/components-react";
import { Track, RoomEvent, DeviceUnsupportedError, Room } from "livekit-client";
import { VideoCodec, RoomConnectOptions } from "livekit-client";
import { decodePassphrase } from "@/utils/client";
import { ExternalE2EEKeyProvider } from "livekit-client";

export function LiveViewerImpl(props: {
  roomName: string;
  region?: string;
  hq: boolean;
  codec: VideoCodec;
  serverUrl: string;
  roomToken: string;
  room: Room;
  participantName: string;
}) {
  const [e2eeSetupComplete, setE2eeSetupComplete] = useState(false);

  const e2eePassphrase =
    typeof window !== "undefined" &&
    decodePassphrase(location.hash.substring(1));

  const worker =
    e2eePassphrase &&
    typeof window !== "undefined" &&
    new Worker(new URL("livekit-client/e2ee-worker", import.meta.url));
  const e2eeEnabled = !!(e2eePassphrase && worker);

  const room = useMemo(() => props.room, [props.room]);

  const connectOptions: RoomConnectOptions = {
    autoSubscribe: true,
  };

  useEffect(() => {
    if (e2eeEnabled) {
      const keyProvider = new ExternalE2EEKeyProvider();
      keyProvider
        .setKey(decodePassphrase(e2eePassphrase))
        .then(() => {
          room.setE2EEEnabled(true).catch((e) => {
            if (e instanceof DeviceUnsupportedError) {
              alert(
                "You're trying to join an encrypted meeting, but your browser does not support it. Please update it to the latest version and try again."
              );
              console.error(e);
            } else {
              throw e;
            }
          });
        })
        .then(() => setE2eeSetupComplete(true));
    } else {
      setE2eeSetupComplete(true);
    }
  }, [e2eeEnabled, room, e2eePassphrase]);

  return (
    <main
      data-lk-theme="default"
      style={{ height: "100%" }}
      className="mt-[100px]"
    >
      <ToastContainer
        autoClose={3000}
        closeOnClick
        hideProgressBar={true}
        draggable
      />
      <LiveKitRoom
        connect={e2eeSetupComplete}
        room={room}
        token={props.roomToken}
        serverUrl={props.serverUrl}
        connectOptions={connectOptions}
        video={false}
        audio={false}
        onError={handleError}
      >
        <TracksContent />
      </LiveKitRoom>
    </main>
  );
}

const TracksContent = () => {
  const tracks = useTracks(
    [
      { source: Track.Source.Camera, withPlaceholder: true },
      { source: Track.Source.ScreenShare, withPlaceholder: false },
    ],
    { updateOnlyOn: [RoomEvent.ActiveSpeakersChanged], onlySubscribed: false }
  );

  const videoTracks = tracks.filter(
    (track) =>
      track.source === Track.Source.Camera && track.publication !== undefined
  );

  return (
    <>
      {videoTracks.length > 0 &&
        videoTracks.map((track) => (
          <VideoTrack
            key={track.participant.identity}
            trackRef={track as TrackReference}
            manageSubscription={true}
          />
        ))}
    </>
  );
};

const handleError = (error: Error) => {
  console.error("Error occurred:", error);
  toast.warning("Please check your device status");
};
