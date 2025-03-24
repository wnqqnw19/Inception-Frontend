import { useState } from "react";
import TypeOfLicenseModal from "../modal/TypeOfLicenseModal";

interface LicenseOptionProps {
  assetId: number;
  text: string | number;
  labelIndex: number;
}

const LicenseOption = ({ assetId, text, labelIndex }: LicenseOptionProps) => {
  const [isShowTermModal, setIsShowTermModal] = useState(false);
  const [textValue, setTextValue] = useState(text);

  const handleShowLicenseModal = () => {
    setIsShowTermModal(true);
  };

  const handleCloseModal = () => {
    setIsShowTermModal(false);
  };

  return (
    <>
      <div
        onClick={handleShowLicenseModal}
        className="text-16 text-[#7030A0] border-[#7030A033] border rounded-[34px] px-2  cursor-pointer"
      >
        {textValue}
      </div>

      {isShowTermModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white max-md mx-2 rounded-lg relative max-h-[85vh] overflow-y-auto mt-[70px] sm:mt-[100px]">
            <TypeOfLicenseModal
              onClose={handleCloseModal}
              assetId={assetId}
              labelIndex={labelIndex}
              setLicenseText={setTextValue}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default LicenseOption;
