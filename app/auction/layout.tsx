import Image from "next/image";
import QuestionMark from "@/app/assets/question-mark.svg";

export default function AuctionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      {/* Question Mark */}
      <div className="fixed bottom-7 sm:bottom-15 lg:bottom-16 right-6 sm:right-14 bg-black w-[50px] sm:w-[64px] h-[50px] sm:h-[64px] rounded-full flex justify-center items-center">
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
