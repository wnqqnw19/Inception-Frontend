"use client";
import * as React from "react";
// import { PageClientImpl } from "./PageClientImpl";
import { isVideoCodec } from "@/lib/validation/room/types";
import { useParams, useSearchParams } from "next/navigation";
import { LiveClientImpl } from "./LiveClientImpl";

export default function LiveRoomPage({ roomName, onLeaveEvent }: { roomName: string, onLeaveEvent: ()=>void }) {
//   const params = useParams();
//   const roomName = Array.isArray(params.roomName)
//     ? params.roomName[0]
//     : params.roomName ?? "";

  const searchParams = useSearchParams() as URLSearchParams & {
    region?: string;
    hq?: string;
    codec?: string;
  };

  const codec =
    typeof searchParams.codec === "string" && isVideoCodec(searchParams.codec)
      ? searchParams.codec
      : "vp9";

  const hq = searchParams.hq === "true" ? true : false;
  const region = searchParams.region;

  return (
    <>
      <LiveClientImpl
        roomName={roomName}
        region={region}
        hq={hq}
        codec={codec}
        onLeaveEvent={onLeaveEvent}
      />
    </>
  );
}
