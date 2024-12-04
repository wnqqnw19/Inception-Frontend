import Image from "next/image";
import { useState } from "react";
import ModalCancelIcon from "@/assets/images/creator/modal-cancel.svg";
import CheckMarkIcon from "@/assets/images/creator/check-mark.svg";
import add_asset_items from "@/data/add-asset-items";
import { toast, ToastContainer } from "react-toastify";

type AddAssetsModalProps = {
  onClose: () => void;
  onSelection: (selectedTitle: string[]) => void;
};

const AddAssetsModal = ({ onClose, onSelection }: AddAssetsModalProps) => {
  const [selectedItems, setSelectedItems] = useState<
    { parentIndex: number; childIndex: number }[]
  >([]);

  const handleSelectionToggle = (parentIndex: number, childIndex: number) => {
    const isSelected = selectedItems.some(
      (item) =>
        item.parentIndex === parentIndex && item.childIndex === childIndex
    );

    if (isSelected) {
      // Remove the item if already selected
      setSelectedItems((prev) =>
        prev.filter(
          (item) =>
            !(
              item.parentIndex === parentIndex && item.childIndex === childIndex
            )
        )
      );
    } else {
      // Add the item if not selected
      setSelectedItems((prev) => [...prev, { parentIndex, childIndex }]);
    }
  };
  const handleDoneClick = () => {
    if (selectedItems && selectedItems.length > 0) {
      const selectedTitles = selectedItems.map(
        (item) =>
          add_asset_items[item.parentIndex]?.content[item.childIndex]?.name
      );

      onSelection(selectedTitles);
      onClose();
    } else {
      toast.warning("No items selected");
    }
  };

  return (
    <div className="w-full flex justify-center items-center relative z-50">
      <ToastContainer
        autoClose={3000}
        closeOnClick
        hideProgressBar={true}
        draggable
      />
      <div className="w-full md:w-[415px] px-10 py-10 bg-white rounded-2xl border-[1px]">
        <button
          className="absolute top-6 right-6 text-gray-600 hover:text-gray-800"
          onClick={onClose}
        >
          <Image
            src={ModalCancelIcon}
            alt="Cancel Modal"
            width={20}
            height={20}
          />
        </button>
        <div className="flex flex-col justify-start items-start gap-4 mt-2">
          {add_asset_items.map((item, parentIndex) => (
            <div
              className="flex flex-col gap-[10px] items-start"
              key={parentIndex}
            >
              <div className="flex gap-[10px]">
                <span className="text-base font-semibold leading-[22px] text-[#F26423]">
                  {item.title}
                </span>
              </div>

              {Array.isArray(item.content) &&
                item.content.map((vContent, childrenIndex) => (
                  <div
                    key={childrenIndex}
                    className="flex items-center gap-2"
                    onClick={() =>
                      handleSelectionToggle(parentIndex, childrenIndex)
                    }
                  >
                    {selectedItems.some(
                      (selectedItem) =>
                        selectedItem.parentIndex === parentIndex &&
                        selectedItem.childIndex === childrenIndex
                    ) ? (
                      <Image
                        src={CheckMarkIcon}
                        alt="Check Mark Icon"
                        width={24}
                        height={24}
                        className="min-w-6"
                      />
                    ) : (
                      <div className="min-w-6 h-6 border-2 border-[#00000050] rounded-full flex items-center justify-center"></div>
                    )}
                    <span className="text-sm font-normal text-gray-700">
                      {vContent.name}
                    </span>
                  </div>
                ))}
            </div>
          ))}
        </div>

        <div className="flex justify-center sm:justify-end mt-3">
          <button
            onClick={handleDoneClick}
            className="w-[89px] h-[39px] bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] cursor-pointer rounded-full px-6 py-[9px]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddAssetsModal;
