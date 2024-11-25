"use client";
import { useProgress } from "@/context/ProgressProvider";
import { useRouter } from "next/navigation";

type RouterProps = {
  prevRouter: string;
  nextRouter: string;
  progressIncresment?: number;
  onNext?: () => void;
};
const PreNextBtn: React.FC<RouterProps> = ({
  prevRouter,
  nextRouter,
  progressIncresment = 20,
  onNext,
}) => {
  const router = useRouter();
  const { updateProgress } = useProgress();

  const handlePrevClick = () => {
    updateProgress(-progressIncresment);
    router.push(prevRouter);
  };

  const handleNextClick = () => {
    if (onNext) {
      onNext();
    } else {
      console.log("Progress Incresment in next button", progressIncresment);
      updateProgress(progressIncresment);
      router.push(nextRouter);
    }
  };
  return (
    <div className="container mx-auto">
      <div className="flex justify-center lg:justify-end items-end gap-6 mt-[40px] sm:mt-[60px] mb-[40px] sm:mb-[45px]">
        <div
          className="flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] w-[100px] sm:w-[182px] h-[36px] sm:h-[56px] rounded-full"
          onClick={handlePrevClick}
        >
          <button className="bg-white text-black px-2 sm:px-8 py-1 sm:py-[10px] text-[13px] sm:text-xl leading-4 sm:leading-[26px] font-medium sm:font-bold rounded-[100px] w-[98px] sm:w-[180px] h-[34px] sm:h-[54px]">
            Previous
          </button>
        </div>

        <button
          className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-2 sm:px-8 py-1 sm:py-[10px] text-[13px] sm:text-xl leading-4 sm:leading-[26px] font-medium sm:font-bold rounded-[100px] w-[94px] sm:w-[142px] h-[34px] sm:h-[54px]"
          onClick={handleNextClick}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default PreNextBtn;
