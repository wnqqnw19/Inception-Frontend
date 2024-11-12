import Image from "next/image";
import QuestionMark from "@/app/assets/question-mark.svg";

import Header from "@/components/Header";
import LogoRound from "@/app/assets/logoRound.svg";
export default function AuctionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="relative">
      <Image
        src={LogoRound}
        alt="Logo Icon"
        className="w-[450px] sm:w-[530px] md:w-[580px] lg:w-[630px] h-[450px] sm:h-[530px] md:h-[580px] lg:h-[630px] opacity-[6%] fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0"
      />
      <Header />
      {children}
    </section>
  );
}
