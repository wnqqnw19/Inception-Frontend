"use client";

import ViewFooter from "@/components/nav/footer/view-footer";
import Header from "@/components/nav/header";
import SocketProvider from "@/context/SocketContext";
const socketServerUrl = process.env.NEXT_PUBLIC_WEBSOCKET_URL;

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col w-[100%] h-[100%]">
      <Header isLoggIn={true} />
      <div className="w-full mt-[100px] min-h-[calc(100vh-262px)]">
        <SocketProvider
          socketServerUrl={
            socketServerUrl || "https://c874-95-217-32-235.ngrok-free.app"
          }
        >
          {children}
        </SocketProvider>
      </div>
      <ViewFooter />
    </section>
  );
}
