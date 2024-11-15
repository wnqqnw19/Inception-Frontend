import Image from "next/image";
import QuestionMark from "@/app/assets/auction/question-mark.svg";

import Header from "@/components/header/Header";
import ProgressBar from "@/components/ProgressBar";
import LogoRound from "@/app/assets/auction/logoRound.svg";
export default function AuctionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="relative mt-[70px] sm:mt-[100px]">
      <Image
        src={LogoRound}
        alt="Logo Icon"
        className="w-[450px] sm:w-[530px] md:w-[580px] lg:w-[630px] h-[450px] sm:h-[530px] md:h-[580px] lg:h-[630px] opacity-[6%] fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0"
      />
      {/* <Header isLoggIn={} /> */}
      <ProgressBar progress={20} />
      {/* Question Mark */}
      <div className="fixed bottom-7 sm:bottom-15 lg:bottom-[130px] right-6 sm:right-14 xl:right-2 2xl:right-14 bg-black w-[50px] sm:w-[64px] h-[50px] sm:h-[64px] rounded-full flex justify-center items-center z-50">
        <Image
          src={QuestionMark}
          alt="Question Mark"
          className="w-[30px] sm:w-[34px] h-[30px] sm:h-[34px]"
        />
      </div>
      {children}
    </section>
  );
}
