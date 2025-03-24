import { useState } from "react";
import TermsModal from "../modal/TermsModal";

interface TermSelectionProps {
  assetId: number;
  text: string | number;
  labelIndex: number;
}

const TermSelection = ({ assetId, text, labelIndex }: TermSelectionProps) => {
  const [isShowTermModal, setIsShowTermModal] = useState(false);
  const [textValue, setTextValue] = useState(text);

  const handleShowTermModal = () => {
    setIsShowTermModal(true);
  };

  const handleCloseModal = () => {
    setIsShowTermModal(false);
  };

  return (
    <>
      <div
        onClick={handleShowTermModal}
        className="text-16 text-[#7030A0] border-[#7030A033] border rounded-[34px] px-2  cursor-pointer"
      >
        {textValue}
      </div>

      {isShowTermModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white max-md mx-auto rounded-lg relative max-h-[85vh] overflow-y-auto mt-[70px] sm:mt-[100px]">
            <TermsModal
              onClose={handleCloseModal}
              assetId={assetId}
              labelIndex={labelIndex}
              selectedTxt={setTextValue}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default TermSelection;
