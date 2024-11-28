"use client";
import Image from "next/image";
import ModalCancelIcon from "@/assets/images/creator/modal-cancel.svg";
import RadioButtonWithInput from "../ui/radio/RadioButtonWithInput";

type onCloseProps = {
  onClose: () => void;
};

const assets = [
  {
    id: 1,
    description:
      "2 Auctioned Single/Dual Stream Video Custom or Full Copyright",
  },
  {
    id: 2,
    description: "Copyrightable Pop, Dance Music",
  },
  {
    id: 3,
    description: "Uploaded Digital Asset Full or Custom Copyright",
  },
  {
    id: 4,
    description: "Tickets",
  },
];

const UnscalpableTicketsModal = ({ onClose }: onCloseProps) => {
  const handleDoneClick = () => {
    console.log("Clicked Done Button");
    onClose();
  };

  return (
    <div className="w-full flex justify-center items-center">
      <div className="w-fit px-3 sm:px-6 md:px-16 xl:px-[117px] py-10 bg-white rounded-2xl border-[1px] relative">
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

        <div className="flex flex-col lg:flex-row justify-between px-1 lg:px-10 gap-8">
          <div className="flex flex-col gap-8 w-full md:w-[534px] px-2 md:px-0">
            <RadioButtonWithInput
              label="Details"
              placeholder="Text"
              type="textarea"
            />
            <RadioButtonWithInput
              label="Upload artwork for NFT Tickets"
              placeholder="Text"
              type="file"
            />
            <RadioButtonWithInput
              label="Quantity [#]"
              placeholder="Text"
              type="number"
            />
          </div>
          <div className="flex flex-col gap-8">
            {assets.map((asset) => (
              <div
                key={asset.id}
                className="flex flex-col items-start gap-[10px] border-[1px] border-[#F2642380] rounded-[16px] w-full sm:w-[389px] h-[119px] py-4 pl-4"
              >
                <div className="flex bg-[#F26423] rounded-[4px] py-[2px] px-[6px] gap-[10px] text-base leading-[21px] font-medium text-white">
                  <p>Asset</p>
                  <p>#{asset.id}</p>
                </div>
                <p
                  className={`text-base leading-[26px] font-normal ${
                    asset.id === 1 ? "max-w-[305px]" : "max-w-[360px]"
                  } text-[#00000095]`}
                >
                  {asset.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end mt-12">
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

export default UnscalpableTicketsModal;
