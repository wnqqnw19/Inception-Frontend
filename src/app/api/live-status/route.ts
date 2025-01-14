import { NextRequest, NextResponse } from "next/server";
import { RoomServiceClient } from "livekit-server-sdk";

const apiKey = process.env.LIVEKIT_API_KEY;
const apiSecret = process.env.LIVEKIT_API_SECRET;
const livekitHost = process.env.LIVEKIT_URL;

if (!apiKey || !apiSecret || !livekitHost) {
  throw new Error("Missing LiveKit environment variables.");
}

const roomService = new RoomServiceClient(livekitHost, apiKey, apiSecret);

export async function POST(req: NextRequest) {
  try {
    const { roomName } = await req.json();

    if (!roomName) {
      return NextResponse.json({ error: "Room name is required." }, { status: 400 });
    }

    // Fetch the list of rooms and check for the specific room
    const rooms = await roomService.listRooms();
    const room = rooms.find((room) => room.name === roomName);

    // Determine if the room is live
    const isLive = room && room.numParticipants > 0;

    return NextResponse.json({ live: isLive });
  } catch (error: any) {
    console.error("Error checking live status:", error);

    return NextResponse.json(
      { error: "Failed to check live stream status." },
      { status: 500 }
    );
  }
}
