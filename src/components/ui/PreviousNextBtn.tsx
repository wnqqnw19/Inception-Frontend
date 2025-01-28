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
          {isLoading ? (
            <ClipLoader
              color="white"
              size={25}
              loading={true}
              aria-label="Loading Spinner"
              data-testid="loader"
            />
          ) : (
            <>
              {" "}
              Next
              <Image
                src="/creator/next-arrow.svg"
                alt="Previous Icon"
                width={24}
                height={24}
                className="w-5 sm:w-6"
              />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default PreviousNextBtn;
