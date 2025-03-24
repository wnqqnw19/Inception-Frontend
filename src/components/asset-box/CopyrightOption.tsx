import { useState } from "react";
import CopyrightsModal from "../modal/CopyrightsModal";

interface CopyrightOptionProps {
  assetId: number;
  text: string | number;
  labelIndex: number;
}

const CopyrightOption = ({
  assetId,
  text,
  labelIndex,
}: CopyrightOptionProps) => {
  const [isShowCopyrightModal, setIsShowCopyrightModal] = useState(false);
  const [textValue, setTextValue] = useState(text);

  const handleShowCopyrightModal = () => {
    setIsShowCopyrightModal(true);
  };

  const handleCloseModal = () => {
    setIsShowCopyrightModal(false);
  };

  return (
    <>
      <div
        onClick={handleShowCopyrightModal}
        className="text-16 text-[#7030A0] border-[#7030A033] border rounded-[34px] px-2  cursor-pointer"
      >
        {textValue}
      </div>

      {isShowCopyrightModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white max-md mx-auto rounded-lg relative max-h-[85vh] overflow-y-auto mt-[70px] sm:mt-[100px]">
            <CopyrightsModal
              onClose={handleCloseModal}
              assetId={assetId}
              labelIndex={labelIndex}
              copyright={textValue}
              setCopyrightText={setTextValue}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default CopyrightOption;
