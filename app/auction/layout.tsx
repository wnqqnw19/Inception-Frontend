import Image from "next/image";
import QuestionMark from "@/app/assets/question-mark.svg";

import Header from "@/components/Header";
import ProgressBar from "@/components/ProgressBar";
import PreNextBtn from "@/components/PrevNextBtn";

export default function AuctionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <Header />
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
      <PreNextBtn />
    </section>
  );
}
