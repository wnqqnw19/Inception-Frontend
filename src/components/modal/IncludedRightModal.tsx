import { use, useState } from "react";
import Image from "next/image";
import ModalCancelIcon from "@/assets/images/creator/modal-cancel.svg";
import CheckboxWithTextarea from "../ui/CheckboxWithTextarea";
import { toast, ToastContainer } from "react-toastify";
import { useDispatch } from "react-redux";
import { updateCopyrightTitle } from "@/redux/slices/auctionSlice";
import CheckboxWithDescription from "../ui/CheckboxWithDescription";

type onCloseProps = {
  assetId: number;
  labelIndex: number;
  includedRight: string | number;
  onClose: () => void;
  setIncludedRightText: (text: string) => void;
};

const IncludedRightOptions = [
  {
    title: "Only the final song on the live stream is included.",
    options: [
      "(Option) License back to use the song in the normal course of business",
      "Retained ownership to use everything not in the final song for any purpose.",
    ],
  },
  {
    title: "Only the final song uploaded after the live stream is included.",
    options: [
      "(Option) License back to use the song in the normal course of business",
      "Retained ownership to use everything not in the final song for any purpose.",
    ],
  },
  {
    title:
      "Everything from the video is usable by the buyer, but only with respect to the song. Any derivative works must be substantially similar to the final song on the live stream.",
    options: [
      "(Option) License back to use the song in the normal course of business",
      "Retained ownership to use everything not in the final song for any purpose.",
    ],
  },
  {
    title:
      "Everything from the video is usable by the buyer, but only with respect to the song. Any derivative works must be substantially similar to the final song uploaded after the live stream.",
    options: [
      "(Option) License back to use the song in the normal course of business",
      "Retained ownership to use everything not in the final song for any purpose.",
    ],
  },
  {
    title:
      "After the auction, the winning bidder can join me for a recorded session where we finalize the song together. This is the final song and only that is included.",
    options: [
      "(Option) License back to use the song in the normal course of business",
      "Retained ownership to use everything not in the final song for any purpose.",
    ],
  },
  {
    title:
      "Everything on the live stream is usable by the buyer for any purpose. (WARNING!)",
    options: [
      "(Option) License back to use the song in the normal course of business",
      "No retained ownership!",
    ],
  },
];

const IncludedRightModal = ({
  onClose,
  assetId,
  labelIndex,
  includedRight,
  setIncludedRightText,
}: onCloseProps) => {
  const dispatch = useDispatch();

  const [selectedOption, setSelectedOption] = useState<number>(-1);

  const handleOptionSelect = (index: number) => {
    setSelectedOption(index);
  };

  const handleDoneClick = () => {
    if (selectedOption === -1) {
      toast.error("Please select an included right option!");
      return;
    }

    const selectedTitle = IncludedRightOptions[selectedOption].title;
    setIncludedRightText(selectedTitle);
    dispatch(
      updateCopyrightTitle({
        assetId,
        labelIndex,
        newText: selectedTitle,
        copyright: { title: includedRight, textareas: [] },
      })
    );

    onClose();
  };

  return (
    <div className="w-full flex justify-center items-center relative">
      <ToastContainer
        autoClose={2000}
        closeOnClick
        hideProgressBar={true}
        draggable
      />
      <button onClick={onClose} className="absolute top-6 right-6">
        <Image src={ModalCancelIcon} alt="close" />
      </button>
      <div className="w-full max-w-[800px] p-8">
        <div className="flex justify-center items-center mb-6">
          <h2 className="text-2xl font-semibold">Included Rights</h2>
        </div>

        <div className="space-y-6">
          {IncludedRightOptions.map((option, index) => (
            <div key={index} className="space-y-4">
              <CheckboxWithDescription
                label={option.title}
                isChecked={selectedOption === index}
                name="includedRights"
                onCheck={() => handleOptionSelect(index)}
                value={index.toString()}
              />
              {option.options && (
                <div className="ml-8 space-y-2">
                  {option.options.map((subOption, subIndex) => (
                    <div key={subIndex}>• {subOption}</div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <button
            onClick={handleDoneClick}
            className="bg-[#F26423] text-white px-6 py-2 rounded-md hover:bg-[#d55a1f] transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default IncludedRightModal;
