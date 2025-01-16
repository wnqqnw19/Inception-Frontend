"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { SettingsMenu } from "@/lib/validation/room/SettingsMenu";
import { ConnectionDetails } from "@/lib/validation/room/types";
import { decodePassphrase } from "@/utils/client";
import {
  formatChatMessageLinks,
  LiveKitRoom,
  LocalUserChoices,
  VideoConference,
} from "@livekit/components-react";
import {
  ExternalE2EEKeyProvider,
  RoomOptions,
  VideoCodec,
  VideoPresets,
  Room,
  DeviceUnsupportedError,
  RoomConnectOptions,
} from "livekit-client";
import { useRouter } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { createStream } from "@/services/streamService";

const CONN_DETAILS_ENDPOINT =
  process.env.NEXT_PUBLIC_CONN_DETAILS_ENDPOINT ?? "/api/connection-details";
const SHOW_SETTINGS_MENU = process.env.NEXT_PUBLIC_SHOW_SETTINGS_MENU == "true";

export function LiveClientImpl(props: {
  roomName: string;
  region?: string;
  hq: boolean;
  codec: VideoCodec;
  onLeaveEvent: () => void;
}) {
  const [connectionDetails, setConnectionDetails] = useState<
    ConnectionDetails | undefined
  >(undefined);

  const fetchConnectionDetails = useCallback(async () => {
    const url = new URL(CONN_DETAILS_ENDPOINT, window.location.origin);

    url.searchParams.append("roomName", props.roomName);
    url.searchParams.append("participantName", "AdamBrodi19");
    if (props.region) {
      url.searchParams.append("region", props.region);
    }

    try {
      const connectionDetailsResp = await fetch(url.toString());
      const connectionDetailsData = await connectionDetailsResp.json();
      setConnectionDetails(connectionDetailsData);
    } catch (error) {
      console.error("Error fetching connection details:", error);
    }
  }, [props.roomName, props.region]);

  useEffect(() => {
    fetchConnectionDetails();
  }, [fetchConnectionDetails]);

  return (
    <main
      data-lk-theme="default"
      style={{ height: "100%" }}
      className="mt-[100px]"
    >
      {connectionDetails === undefined ? (
        <div style={{ display: "grid", placeItems: "center", height: "100%" }}>
          <p>Loading connection details...</p>
        </div>
      ) : (
        <VideoConferenceComponent
          connectionDetails={connectionDetails}
          userChoices={{
            username: "AdamBrodi19",
            videoEnabled: true,
            audioEnabled: true,
            videoDeviceId: "default",
            audioDeviceId: "default",
          }}
          options={{
            codec: props.codec,
            hq: props.hq,
            roomname: props.roomName,
          }}
          onLeaveEvent={props.onLeaveEvent}
        />
      )}
    </main>
  );
}

const VideoConferenceComponent = (props: {
  userChoices: LocalUserChoices;
  connectionDetails: ConnectionDetails;
  options: {
    hq: boolean;
    codec: VideoCodec;
    roomname: string;
  };
  onLeaveEvent: () => void;
}) => {
  const e2eePassphrase =
    typeof window !== "undefined" &&
    decodePassphrase(location.hash.substring(1));
  useEffect(() => {
    if (
      props.connectionDetails &&
      props.connectionDetails.participantToken &&
      props.connectionDetails.serverUrl &&
      props.options.roomname
    ) {
      const walletAddr = localStorage.getItem("walletAddress") as string;
      const roomtoken = props.connectionDetails.participantToken;
      const authToken = props.connectionDetails.authToken;
      const serverUrl = props.connectionDetails.serverUrl;
      const roomname = props.options.roomname;

      createStream(walletAddr, roomtoken, authToken, serverUrl, roomname)
        .then((streamData) => {
          console.log("Stream Data Created:", streamData);
        })
        .catch((error) => {
          console.error("Error creating stream:", error);
        });
    }
  }, [props]);

  const worker =
    typeof window !== "undefined" &&
    e2eePassphrase &&
    new Worker(new URL("livekit-client/e2ee-worker", import.meta.url));
  const e2eeEnabled = !!(e2eePassphrase && worker);
  const keyProvider = new ExternalE2EEKeyProvider();
  const [e2eeSetupComplete, setE2eeSetupComplete] = React.useState(false);

  const roomOptions = React.useMemo((): RoomOptions => {
    let videoCodec: VideoCodec | undefined = props.options.codec
      ? props.options.codec
      : "vp9";
    if (e2eeEnabled && (videoCodec === "av1" || videoCodec === "vp9")) {
      videoCodec = undefined;
    }
    return {
      videoCaptureDefaults: {
        deviceId: props.userChoices.videoDeviceId ?? undefined,
        resolution: props.options.hq ? VideoPresets.h2160 : VideoPresets.h720,
      },
      publishDefaults: {
        dtx: false,
        videoSimulcastLayers: props.options.hq
          ? [VideoPresets.h1080, VideoPresets.h720]
          : [VideoPresets.h540, VideoPresets.h216],
        red: !e2eeEnabled,
        videoCodec,
      },
      audioCaptureDefaults: {
        deviceId: props.userChoices.audioDeviceId ?? undefined,
      },
      adaptiveStream: { pixelDensity: "screen" },
      dynacast: true,
      e2ee: e2eeEnabled
        ? {
            keyProvider,
            worker,
          }
        : undefined,
    };
  }, [props.userChoices, props.options.hq, props.options.codec]);

  const room = React.useMemo(() => new Room(roomOptions), []);

  useEffect(() => {
    if (e2eeEnabled) {
      keyProvider
        .setKey(decodePassphrase(e2eePassphrase))
        .then(() => {
          room.setE2EEEnabled(true).catch((e) => {
            if (e instanceof DeviceUnsupportedError) {
              alert(
                `You're trying to join an encrypted meeting, but your browser does not support it. Please update it to the latest version and try again.`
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

  const connectOptions = React.useMemo((): RoomConnectOptions => {
    return {
      autoSubscribe: true,
    };
  }, []);

  const router = useRouter();
  //   const handleOnLeave = React.useCallback(
  //     () => router.push("/auction/creator"),
  //     [router]
  //   );
  const handleOnLeave = React.useCallback(() => props.onLeaveEvent(), [router]);
  // const handleError = React.useCallback((error: Error) => {
  //   console.error(error);
  //   alert(
  //     `Encountered an unexpected error, check the console logs for details: ${error.message}`
  //   );
  // }, []);

  const handleError = React.useCallback((error: Error) => {
    console.log(
      "Encountered an unexpected error, check the console logs for details:",
      error
    );
    // alert(
    //   `Encountered an unexpected error, check the console logs for details: ${error.message}`
    // );
    toast.warning("Please check your device status");
  }, []);

  const handleEncryptionError = React.useCallback((error: Error) => {
    // console.error(error);
    // alert(
    //   `Encountered an unexpected encryption error, check the console logs for details: ${error.message}`
    // );
    console.log(error);
  }, []);

  // localStorage.setItem(
  //   "participanTtoken",
  //   props.connectionDetails.participantToken
  // );

  return (
    <>
      <ToastContainer
        autoClose={3000}
        closeOnClick
        hideProgressBar={true}
        draggable
      />
      <LiveKitRoom
        connect={e2eeSetupComplete}
        room={room}
        token={props.connectionDetails.participantToken}
        serverUrl={props.connectionDetails.serverUrl}
        connectOptions={connectOptions}
        video={props.userChoices.videoEnabled}
        audio={props.userChoices.audioEnabled}
        onDisconnected={handleOnLeave}
        onEncryptionError={handleEncryptionError}
        onError={handleError}
      >
        <VideoConference
          chatMessageFormatter={formatChatMessageLinks}
          SettingsComponent={SHOW_SETTINGS_MENU ? SettingsMenu : undefined}
        />
        {/* <DebugMode />
        <RecordingIndicator /> */}
      </LiveKitRoom>
    </>
  );
};
