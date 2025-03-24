import { useState } from "react";
import IncludedRightModal from "../modal/IncludedRightModal";

interface IncludedRightOptionProps {
  assetId: number;
  text: string | number;
  labelIndex: number;
}

const IncludedRightOption = ({
  assetId,
  text,
  labelIndex,
}: IncludedRightOptionProps) => {
  const [isShowIncludedRightModal, setIsShowIncludedRightModal] = useState(false);
  const [textValue, setTextValue] = useState(text);

  const handleShowIncludedRightModal = () => {
    setIsShowIncludedRightModal(true);
  };

  const handleCloseModal = () => {
    setIsShowIncludedRightModal(false);
  };

  return (
    <>
      <div
        onClick={handleShowIncludedRightModal}
        className="text-16 text-[#7030A0] border-[#7030A033] border rounded-[34px] px-2  cursor-pointer"
      >
        {textValue}
      </div>

      {isShowIncludedRightModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white max-md mx-auto rounded-lg relative max-h-[85vh] overflow-y-auto mt-[70px] sm:mt-[100px]">
            <IncludedRightModal
              onClose={handleCloseModal}
              assetId={assetId}
              labelIndex={labelIndex}
              includedRight={textValue}
              setIncludedRightText={setTextValue}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default IncludedRightOption;
