import Image from "next/image";
import { ClipLoader } from "react-spinners";
interface PreviousNextBtnProps {
  handleClickPreviousBtn: () => void;
  handleClickNextBtn: () => void;
  isLoading?: boolean;
  disabled?: boolean;
}

const PreviousNextBtn = ({
  handleClickPreviousBtn,
  handleClickNextBtn,
  isLoading = false,
  disabled = false,
}: PreviousNextBtnProps) => {
  return (
    <div className="w-full flex justify-end md:pr-[174px] xl:pr-0">
      <div className="flex justify-center lg:justify-end items-end gap-6 my-[40px] sm:my-[45px]">
        <div className="flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] w-[100px] sm:w-[182px] h-[36px] sm:h-[56px] rounded-full">
          <button className="previous-button" onClick={handleClickPreviousBtn}>
            <Image
              src="/creator/prev-arrow.svg"
              alt="Previous Icon"
              width={24}
              height={24}
              className="w-5 sm:w-6"
            />
            <span className="gradient-text">Previous</span>{" "}
          </button>
        </div>
        <button
          className="next-button"
          onClick={handleClickNextBtn}
          disabled={disabled}
        >
          Next{" "}
          {isLoading ? (
            <div>
              <svg
                className="animate-spin -ml-1 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
            </div>
          ) : (
            <Image
              src="/creator/next-arrow.svg"
              alt="Previous Icon"
              width={24}
              height={24}
              className="w-5 sm:w-6"
            />
          )}
        </button>
      </div>
    </div>
  );
};

export default PreviousNextBtn;
