"use client";
// import { useProgress } from "@/context/ProgressProvider";
import { useRouter } from "next/navigation";
import Image from "next/image";

type RouterProps = {
  // prevRouter: string;
  nextRouter: string;
  progressIncresment?: number;
  isNextBtnShow?: boolean;
  isPrevBtnShow?: boolean;
  onNext?: () => void;
};
const PreNextBtn: React.FC<RouterProps> = ({
  // prevRouter,
  nextRouter,
  // progressIncresment = 20,
  isNextBtnShow,
  isPrevBtnShow,
  onNext,
}) => {
  const router = useRouter();
  // const { updateProgress } = useProgress();

  const handlePrevClick = () => {
    // updateProgress(-progressIncresment);
    // // router.push(prevRouter);
    router.back();
  };

  const handleNextClick = () => {
    if (onNext) {
      onNext();
    } else {
      // updateProgress(progressIncresment);
      router.push(nextRouter);
    }
  };
  return (
    <div className="container mx-auto">
      <div className="flex justify-center lg:justify-end items-end gap-6 mt-[40px] sm:mt-[60px] mb-[40px] sm:mb-[45px]">
        {isPrevBtnShow && (
          <div
            className="flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] w-[100px] sm:w-[182px] h-[36px] sm:h-[56px] rounded-full"
            onClick={handlePrevClick}
          >
            <button className="flex justify-center items-center bg-white text-black px-2 sm:px-8 py-1 sm:py-[10px] rounded-[100px] w-[98px] sm:w-[180px] h-[34px] sm:h-[54px] gap-1 sm:gap-2">
              <Image
                src="/creator/prev-arrow.svg"
                alt="Previous Icon"
                width={24}
                height={24}
                className="w-5 sm:w-6"
              />
              <span className="bg-gradient-to-b from-[#F26423] to-[#FEE403] inline-block text-transparent bg-clip-text text-[13px] sm:text-xl leading-4 sm:leading-[26px] font-medium sm:font-bold">
                Previous
              </span>{" "}
            </button>
          </div>
        )}
        {isNextBtnShow && (
          <button
            className="flex items-center justify-center bg-gradient-to-b from-[#F26423] to-[#FEE403] text-[#FAFAFA] gap-2 px-2 sm:px-8 py-1 sm:py-[10px] text-[13px] sm:text-xl leading-4 sm:leading-[26px] font-medium sm:font-bold rounded-[100px] w-[94px] sm:w-[142px] h-[34px] sm:h-[54px]"
            onClick={handleNextClick}
          >
            Next
            <Image
              src="/creator/next-arrow.svg"
              alt="Previous Icon"
              width={24}
              height={24}
              className="w-5 sm:w-6"
            />
          </button>
        )}
      </div>
    </div>
  );
};

export default PreNextBtn;
