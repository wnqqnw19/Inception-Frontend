"use client";

import ViewFooter from "@/components/nav/footer/view-footer";
import Header from "@/components/nav/header";
import { RootState } from "@/redux/store";
import {
  connectToWebSocket,
  createdRoom,
  disconnectWebSocket,
} from "@/services/webSocketService";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const socketServerUrl = "http://localhost:4000";

  // const dispatch = useDispatch();
  // const roomName = useSelector((state: RootState) => state.stream.roomName);

  // useEffect(() => {
  //   connectToWebSocket(socketServerUrl);
  //   if (roomName) createdRoom(roomName);

  //   return () => {
  //     disconnectWebSocket();
  //   };
  // }, []);

  return (
    <section className="flex flex-col w-[100%] h-[100vh]">
      {" "}
      <Header isLoggIn={true} />
      {children}
      <ViewFooter />
    </section>
  );
}
