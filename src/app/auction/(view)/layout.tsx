"use client";

import ViewFooter from "@/components/nav/footer/view-footer";
import Header from "@/components/nav/header";

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col w-[100%] h-[100%]">
      {" "}
      <Header isLoggIn={true} />
      <div className="w-full mt-[100px] min-h-[calc(100vh-262px)]">
        {children}
      </div>
      <ViewFooter />
    </section>
  );
}
