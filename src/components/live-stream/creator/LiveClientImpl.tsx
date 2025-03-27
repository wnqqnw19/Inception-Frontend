"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useRef,
} from "react";
import { ConnectionDetails } from "@/lib/room/types";
import { decodePassphrase } from "@/utils/client";
import {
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
import { usePathname, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { createStream } from "@/services/streamService";
import { RecordingService } from "@/services/recordingService";
import { saveLiveVideoIpfsUrl } from "@/api/asset";

const CONN_DETAILS_ENDPOINT =
  process.env.NEXT_PUBLIC_CONN_DETAILS_ENDPOINT ?? "/api/connection-details";

export function LiveClientImpl(props: {
  roomName: string;
  firstName: string;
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
    url.searchParams.append("participantName", props.firstName);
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
            username: props.firstName,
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
  const pathname = usePathname();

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
  const [e2eeSetupComplete, setE2eeSetupComplete] = useState(false);

  const roomOptions = useMemo((): RoomOptions => {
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

  const room = useMemo(() => new Room(roomOptions), []);

  const [recordingService, setRecordingService] =
    useState<RecordingService | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingUrl, setRecordingUrl] = useState<string | null>(null);
  const [isRoomReady, setIsRoomReady] = useState(false);
  const [recordingState, setRecordingState] = useState<
    "idle" | "recording" | "paused"
  >("idle");

  const [isRecordingPaused, setIsRecordingPaused] = useState(false);

  // Keep track of the room instance
  const roomRef = useRef<Room | null>(null);

  const initializeRecording = useCallback((room: Room) => {
    if (!room.localParticipant) {
      console.log("Waiting for local participant...");
      setTimeout(() => initializeRecording(room), 500);
      return;
    }

    try {
      console.log("Local participant ready:", room.localParticipant.identity);
      const recording = new RecordingService(room);
      setRecordingService(recording);
      setIsRoomReady(true);
      console.log("Recording service initialized successfully");
    } catch (error) {
      console.error("Error initializing recording service:", error);
    }
  }, []);

  const handleRoomConnected = useCallback(
    (connectedRoom: Room) => {
      console.log(
        "Room connected, initializing recording service",
        connectedRoom
      );
      console.log("Connection details:", props.connectionDetails);

      if (!connectedRoom) {
        console.error("Connected room is undefined");
        return;
      }

      roomRef.current = connectedRoom;
      console.log("Room state:", connectedRoom.state);

      try {
        // Initial check for room state
        if (connectedRoom.state === "connected") {
          console.log("Room already connected, initializing...");
          initializeRecording(connectedRoom);
        } else {
          console.log(
            `Room not yet connected, current state: ${connectedRoom.state}`
          );

          // Set up a single interval to check both room state and local participant
          const checkInterval = setInterval(() => {
            if (!roomRef.current) {
              clearInterval(checkInterval);
              return;
            }

            if (roomRef.current.state === "connected") {
              console.log("Room now connected, checking local participant...");
              if (roomRef.current.localParticipant) {
                console.log("Local participant available");
                clearInterval(checkInterval);
                initializeRecording(roomRef.current);
              }
            }
          }, 500);

          // Clear interval after 10 seconds if not connected
          setTimeout(() => {
            clearInterval(checkInterval);
            if (!isRoomReady) {
              console.log("Room connection timed out");
              toast.error("Failed to connect to room");
            }
          }, 10000);
        }
      } catch (error) {
        console.error("Error in handleRoomConnected:", error);
      }
    },
    [initializeRecording]
  );

  // Handle room state changes
  useEffect(() => {
    const currentRoom = roomRef.current;
    console.log("Current room in useEffect:", currentRoom);
    if (!currentRoom) return;

    const handleDisconnect = () => {
      console.log("Room disconnected");
      setIsRoomReady(false);
      setRecordingService(null);
    };

    try {
      currentRoom.on("disconnected", handleDisconnect);
    } catch (error) {
      console.error("Error setting up room listeners:", error);
    }

    return () => {
      try {
        currentRoom.off("disconnected", handleDisconnect);
      } catch (error) {
        console.error("Error cleaning up room listeners:", error);
      }
    };
  }, [roomRef.current]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      setIsRoomReady(false);
      setRecordingService(null);
      if (roomRef.current) {
        try {
          roomRef.current.removeAllListeners();
        } catch (error) {
          console.error("Error removing room listeners:", error);
        }
      }
      roomRef.current = null;
    };
  }, []);

  const startRecording = async () => {
    console.log("Starting recording...");
    if (!recordingService) {
      console.error("Recording service not initialized");
      toast.error("Recording service not ready");
      return;
    }

    if (!isRoomReady) {
      toast.error("Please wait for room initialization");
      return;
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      await recordingService.startRecording();
      setRecordingState("recording");
      setIsRecording(true);
      toast.success("Recording started");
    } catch (error: any) {
      console.error("Error starting recording:", error);
      toast.error(error.message || "Failed to start recording");
    }
  };

  const pauseRecording = async () => {
    if (!recordingService) {
      console.error("Recording service not initialized");
      return;
    }

    if (recordingState !== "recording") {
      toast.warning("Recording must be active to pause");
      return;
    }

    try {
      await recordingService.pauseRecording();
      setRecordingState("paused");
      toast.success("Recording paused");
    } catch (error: any) {
      console.error("Error pausing recording:", error);
      toast.error(error.message || "Failed to pause recording");
    }
  };

  const resumeRecording = async () => {
    if (!recordingService) {
      console.error("Recording service not initialized");
      return;
    }

    if (recordingState !== "paused") {
      toast.warning("Recording must be paused to resume");
      return;
    }

    try {
      await recordingService.resumeRecording();
      setRecordingState("recording");
      toast.success("Recording resumed");
    } catch (error: any) {
      console.error("Error resuming recording:", error);
      toast.error(error.message || "Failed to resume recording");
    }
  };

  const stopRecording = async () => {
    if (!recordingService) {
      console.error("Recording service not initialized");
      return;
    }

    setShowSaveModal(true);
  };

  const toggleRecording = useCallback(() => {
    if (isRecordingPaused) {
      resumeRecording();
    } else {
      pauseRecording();
    }
    setIsRecordingPaused(!isRecordingPaused);
  }, [isRecordingPaused, pauseRecording, resumeRecording]);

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
  const handleOnLeave = React.useCallback(() => props.onLeaveEvent(), [router]);

  const handleError = React.useCallback((error: Error) => {
    console.log(
      "Encountered an unexpected error, check the console logs for details:",
      error
    );
    toast.warning("Please check your device status");
  }, []);

  const [isUploading, setIsUploading] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);

  const handleEncryptionError = React.useCallback((error: Error) => {
    console.log(error);
  }, []);

  const handleSaveConfirm = async () => {
    setShowSaveModal(false);
    setIsUploading(true);
    toast.info("Saving recording to IPFS...");

    try {
      const ipfsUrl = await recordingService!.stopRecording();
      const nftTokenId = localStorage.getItem("tokenId") as string;
      const videoIpfsUrl = localStorage.getItem("videoIpfsUrl") as string;
      console.log("IPFS URL saved in LocalStorage:", videoIpfsUrl);
      if (ipfsUrl) {
        const saveVieoToIpfs = async () => {
          await saveLiveVideoIpfsUrl(nftTokenId, videoIpfsUrl);
        };

        saveVieoToIpfs();
      }

      setIsRecording(false);
      setRecordingUrl(ipfsUrl);
      toast.success("Recording successfully saved to IPFS!");
    } catch (error: any) {
      console.error("Failed to stop recording:", error);
      toast.error(error.message || "Failed to save recording");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSaveCancel = async () => {
    setShowSaveModal(false);
    try {
      await recordingService!.stopRecording();
      setIsRecording(false);
      setRecordingUrl(null);
    } catch (error: any) {
      console.error("Failed to stop recording:", error);
      toast.error(error.message || "Failed to stop recording");
    }
  };

  return (
    <>
      <LiveKitRoom
        room={room}
        connect={e2eeSetupComplete}
        token={props.connectionDetails.participantToken}
        serverUrl={props.connectionDetails.serverUrl}
        connectOptions={connectOptions}
        video={props.userChoices.videoEnabled}
        audio={props.userChoices.audioEnabled}
        onConnected={() => handleRoomConnected(room)}
        onDisconnected={handleOnLeave}
        onEncryptionError={handleEncryptionError}
        onError={handleError}
      >
        {showSaveModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4">
              <h3 className="text-lg font-semibold mb-4">Save Recording</h3>
              <p className="text-gray-600 mb-6">
                Do you want to save this recording to IPFS?
              </p>
              <div className="flex justify-end gap-3">
                <button
                  onClick={handleSaveCancel}
                  className="px-4 py-2 rounded bg-gray-200 text-gray-800 hover:bg-gray-300 transition-colors"
                  disabled={isUploading}
                >
                  Don't Save
                </button>
                <button
                  onClick={handleSaveConfirm}
                  className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600 transition-colors flex items-center gap-2"
                  disabled={isUploading}
                >
                  {isUploading ? (
                    <>
                      <span className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                      <span>Saving...</span>
                    </>
                  ) : (
                    "Save to IPFS"
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {pathname === "/creator/auction" && (
          <div className="recording-controls absolute top-[10px] right-[40px] z-50 flex gap-2">
            {!isRecording ? (
              <button
                onClick={startRecording}
                className={`px-2 py-1 rounded-[6px] ${
                  isRoomReady
                    ? "bg-blue-500 text-white cursor-pointer hover:bg-blue-600"
                    : "bg-gray-400 text-gray-200 cursor-not-allowed"
                }`}
                disabled={!isRoomReady}
              >
                {isRoomReady ? "Start Recording" : "Connecting..."}
              </button>
            ) : (
              <button
                onClick={stopRecording}
                disabled={isUploading}
                className={`px-4 py-2 rounded ${
                  isUploading
                    ? "bg-gray-500 cursor-not-allowed"
                    : "bg-red-500 hover:bg-red-600"
                } text-white flex items-center gap-2`}
              >
                {isUploading ? (
                  <>
                    <span className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                    <span>Saving...</span>
                  </>
                ) : (
                  "Stop Recording"
                )}
              </button>
            )}
            {isRecording && (
              <button
                onClick={toggleRecording}
                className="px-2 py-1 rounded-[6px] bg-blue-500 text-white cursor-pointer hover:bg-blue-600"
                disabled={!isRoomReady}
              >
                {isRecordingPaused ? "Resume" : "Pause"}
              </button>
            )}
          </div>
        )}

        <VideoConference />
      </LiveKitRoom>
      {recordingUrl && (
        <div className="mt-4">
          <p>
            Recording saved:{" "}
            <a href={recordingUrl} target="_blank" rel="noopener noreferrer">
              {recordingUrl}
            </a>
          </p>
        </div>
      )}
    </>
  );
};
