import { useState } from "react";
import RoyaltiesModal from "../modal/RoyaltiesModal";
type UpdatedRoyalty = {
  assetId: number;
  labelIndex: number;
  royalty: string;
}

interface TermSelectionProps {
  assetId: number;
  text: string | number;
  labelIndex: number;
  updatedRoyalties: (updatedRoylaties: UpdatedRoyalty) => void;
}

const CreatorRoyaltieOption = ({
  assetId,
  text,
  labelIndex,
  updatedRoyalties,
}: TermSelectionProps) => {
  const [isShowRoyaltiesModal, setIsShowRoyaltiesModal] = useState(false);
  const [textValue, setTextValue] = useState(text);

  const handleShowRoyaltiesModal = () => {
    setIsShowRoyaltiesModal(true);
  };

  const handleCloseModal = () => {
    setIsShowRoyaltiesModal(false);
  };

  return (
    <>
      <div
        onClick={handleShowRoyaltiesModal}
        className="text-16 text-[#7030A0] border-[#7030A033] border rounded-[34px] px-2  cursor-pointer"
      >
        {textValue}
      </div>

      {isShowRoyaltiesModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white max-md mx-auto rounded-lg relative max-h-[85vh] overflow-y-auto mt-[70px] sm:mt-[100px]">
            <RoyaltiesModal
              onClose={handleCloseModal}
              assetId={assetId}
              labelIndex={labelIndex}
              setRoyaltiesText={setTextValue}
              updatedRoyalties={updatedRoyalties}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default CreatorRoyaltieOption;
