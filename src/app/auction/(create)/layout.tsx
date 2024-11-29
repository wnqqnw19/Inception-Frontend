"use client";

import Image from "next/image";
import QuestionMark from "@/assets/images/creator/question-mark.svg";
import Logo from "@/assets/images/landing/logo.svg";
import LogoRound from "@/assets/images/creator/logoRound.svg";
// import ProgressBar from "@/components/ProgressBar";
// import { ProgressProvider, useProgress } from "@/context/ProgressProvider";
// import VideoContentCategory from "@/components/ui/VideoContentCategory";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";


export default function AuctionLayout({
  children,
}: {  
  children: React.ReactNode;
}) {
  const videoContent = useSelector<RootState>(
    (state) => state.auction.videoContent
  ) as string;

  const subContent = useSelector<RootState, string[]>(
    (state) => state.auction.subContent
  );
  
  return (
    <section className="relative mt-[70px] sm:mt-[100px]">
      <Image
        src={LogoRound}
        alt="Logo Icon"
        className="w-[450px] sm:w-[530px] md:w-[580px] lg:w-[630px] h-[450px] sm:h-[530px] md:h-[580px] lg:h-[630px] opacity-[6%] fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0"
      />
      <header className="flex justify-center items-center z-50 fixed top-0 w-full bg-black">
        <div className="flex items-center w-full xl:w-[1440px] max-w-[1440px] mx-auto h-[70px] sm:h-[100px] z-0 px-10 xl:px-[136px] justify-center relative">
          <Image
            src={Logo}
            alt="Logo"
            className="w-[137px] sm:w-[209px] h-[35px] sm:h-[53px]"
          />
        </div>
      </header>

      <div className="fixed bottom-1/4 md:bottom-15 lg:bottom-[130px] right-6 sm:right-14 xl:right-2 2xl:right-14 bg-black w-[50px] sm:w-[64px] h-[50px] sm:h-[64px] rounded-full flex justify-center items-center z-50">
        <Image
          src={QuestionMark}
          alt="Question Mark"
          className="w-[30px] sm:w-[34px] h-[30px] sm:h-[34px]"
        />
      </div>
      {/* <ProgressProvider> */}
        {/* <ProgressBarWrapper /> */}
        {/* <VideoContentCategory
          mtitle={videoContent}
          initialSubtitle={subContent}
        /> */}
        {children}
      {/* </ProgressProvider> */}
    </section>
  );
}
// const ProgressBarWrapper = () => {
//   const { progress } = useProgress();
//   return <ProgressBar progress={progress} />;
// };
