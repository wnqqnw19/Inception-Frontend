"use client";

import * as React from "react";
import { isVideoCodec } from "@/lib/validation/room/types";
import { useSearchParams } from "next/navigation";
import { LiveClientImpl } from "./LiveClientImpl";

export default function LiveRoomPage({
  roomName,
  firstName,
  onLeaveEvent,
}: {
  roomName: string;
  firstName: string;
  onLeaveEvent: () => void;
}) {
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
        firstName={firstName}
        region={region}
        hq={hq}
        codec={codec}
        onLeaveEvent={onLeaveEvent}
      />
    </>
  );
}
