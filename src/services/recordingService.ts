import { setLiveVideoIpfsUrl } from "@/redux/slices/streamSlice";
import axios from "axios";
import { Room } from "livekit-client";

const PINATA_API_KEY = process.env.NEXT_PUBLIC_PINATA_API_KEY;
const PINATA_API_SECRET = process.env.NEXT_PUBLIC_PINATA_API_SECRET;
const PINATA_JWT = process.env.NEXT_PUBLIC_PINATA_JWT;

export class RecordingService {
  private mediaRecorder: MediaRecorder | null = null;
  private recordedChunks: Blob[] = [];
  private room: Room;
  private isRecording: boolean = false;
  private isPaused: boolean = false;

  constructor(room: Room) {
    this.room = room;
    this.setupRoomListeners();
  }

  private setupRoomListeners() {
    this.room.on("disconnected", () => {
      if (this.isRecording) {
        this.stopRecording().catch(console.error);
      }
    });

    this.room.on("trackUnpublished", () => {
      if (this.isRecording) {
        this.restartRecording().catch(console.error);
      }
    });
  }

  async startRecording() {
    if (this.isRecording) {
      console.log("Recording already in progress");
      return;
    }

    try {
      if (this.room.state !== "connected") {
        throw new Error(
          `Room not connected. Current state: ${this.room.state}`
        );
      }

      if (!this.room.localParticipant) {
        throw new Error("Local participant not initialized");
      }

      const tracks = this.getAllTracks();
      console.log(
        "Available tracks:",
        tracks.map((t) => ({
          kind: t.kind,
          enabled: t.enabled,
          id: t.id,
        }))
      );

      if (tracks.length === 0) {
        throw new Error("No tracks available for recording");
      }

      console.log("Tracks in recording service:", tracks);

      const mediaStream = new MediaStream(tracks);

      console.log("Media stream in recording service:", mediaStream);

      const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
        ? "video/webm;codecs=vp9"
        : "video/webm";

      this.mediaRecorder = new MediaRecorder(mediaStream, {
        mimeType,
        videoBitsPerSecond: 3000000, // 3 Mbps
      });

      this.recordedChunks = [];

      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          this.recordedChunks.push(event.data);
          console.log("Recorded chunk size:", event.data.size);
        }
      };

      this.mediaRecorder.onerror = (event) => {
        console.error("MediaRecorder error:", event);
        this.stopRecording().catch(console.error);
      };

      this.mediaRecorder.start(1000); // Capture every second
      this.isRecording = true;
      console.log("Recording started successfully");
    } catch (error) {
      console.error("Error starting recording:", error);
      throw error;
    }
  }

  async stopRecording(): Promise<string> {
    console.log("click stop recording");
    if (!this.isRecording || !this.mediaRecorder) {
      throw new Error("No recording in progress");
    }

    return new Promise((resolve, reject) => {
      this.mediaRecorder!.onstop = async () => {
        try {
          const ipfsUrl = await this.uploadToIPFS();
          this.isRecording = false;
          console.log("isRecording false...");
          this.recordedChunks = [];
          resolve(ipfsUrl);
        } catch (error) {
          reject(error);
        }
      };

      this.mediaRecorder!.stop();
    });
  }

  async pauseRecording() {
    if (!this.isRecording || !this.mediaRecorder) {
      throw new Error("No recording in progress");
    }

    if (this.isPaused) {
      throw new Error("Recording is already paused");
    }

    try {
      this.mediaRecorder!.pause();
      this.isPaused = true;
      console.log("Recording paused");
    } catch (error) {
      console.error("Error pausing recording:", error);
      throw error;
    }
  }

  async resumeRecording() {
    if (!this.isRecording || !this.mediaRecorder) {
      throw new Error("No recording in progress");
    }

    if (!this.isPaused) {
      throw new Error("Recording is not paused");
    }

    try {
      this.mediaRecorder!.resume();
      this.isPaused = false;
      console.log("Recording resumed");
    } catch (error) {
      console.error("Error resuming recording:", error);
      throw error;
    }
  }

  private async restartRecording() {
    try {
      await this.stopRecording();
      await this.startRecording();
    } catch (error) {
      console.error("Error restarting recording:", error);
    }
  }

  private getAllTracks(): MediaStreamTrack[] {
    const tracks: MediaStreamTrack[] = [];

    try {
      // Check if room and local participant exist
      if (!this.room || !this.room.localParticipant) {
        console.log("Room or local participant not available:", {
          room: !!this.room,
          localParticipant: !!this.room?.localParticipant,
        });
        return tracks;
      }

      // Get local participant's tracks
      const localTracks = Array.from(
        this.room.localParticipant.trackPublications.values()
      );
      console.log("Found local tracks:", localTracks.length);

      localTracks.forEach((publication) => {
        const track = publication.track;
        if (track?.mediaStreamTrack && track.mediaStreamTrack.enabled) {
          console.log("Adding local track:", {
            kind: track.kind,
            enabled: track.mediaStreamTrack.enabled,
            id: track.mediaStreamTrack.id,
          });
          tracks.push(track.mediaStreamTrack);
        }
      });

      // Get remote participants' tracks
      // const participants = Array.from(this.room.participants.values());
      // console.log('Found remote participants:', participants.length);

      // participants.forEach((participant) => {
      //   const remoteTracks = Array.from(participant.trackPublications.values());
      //   remoteTracks.forEach((publication) => {
      //     const track = publication.track;
      //     if (track?.mediaStreamTrack && track.mediaStreamTrack.enabled) {
      //       console.log('Adding remote track:', {
      //         kind: track.kind,
      //         enabled: track.mediaStreamTrack.enabled,
      //         id: track.mediaStreamTrack.id,
      //         participant: participant.identity
      //       });
      //       tracks.push(track.mediaStreamTrack);
      //     }
      //   });
      // });

      console.log(`Total tracks collected: ${tracks.length}`);
      return tracks;
    } catch (error) {
      console.error("Error getting tracks:", error);
      return [];
    }
  }

  private async uploadToIPFS(): Promise<string> {
    if (!PINATA_API_KEY || !PINATA_API_SECRET) {
      throw new Error("Pinata credentials not configured");
    }

    console.log("Uploading to IPFS...");

    const videoBlob = new Blob(this.recordedChunks, { type: "video/webm" });
    const file = new File([videoBlob], `stream-${Date.now()}.webm`, {
      type: "video/webm",
    });

    const formData = new FormData();
    formData.append("file", file);

    // Pinata Metadata (Optional)
    const metadata = JSON.stringify({
      name: file.name,
    });
    formData.append("pinataMetadata", metadata);

    // Pinata Options (Optional)
    const options = JSON.stringify({
      cidVersion: 1,
    });
    formData.append("pinataOptions", options);

    try {
      const response = await axios.post(
        "https://api.pinata.cloud/pinning/pinFileToIPFS",
        formData,
        {
          maxBodyLength: Infinity,
          headers: {
            pinata_api_key: PINATA_API_KEY!,
            pinata_secret_api_key: PINATA_API_SECRET!,
          },
        }
      );

      const ipfsUrl = `https://gateway.pinata.cloud/ipfs/${response.data.IpfsHash}`;
      console.log("Uploaded to IPFS:", ipfsUrl);
      const videoIpfsUrl = `https://fuchsia-necessary-ox-906.mypinata.cloud/ipfs/${response.data.IpfsHash}`;
      localStorage.setItem("videoIpfsUrl", videoIpfsUrl);
      return ipfsUrl;
    } catch (error: any) {
      console.error("Error uploading to IPFS:", error.response?.data || error);
      throw error;
    }
  }
}
