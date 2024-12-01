"use client";
import Image from "next/image";
import ModalCancelIcon from "@/assets/images/creator/modal-cancel.svg";
import RadioButtonWithInput from "../ui/radio/RadioButtonWithInput";
import { useState } from "react";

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

  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      setFileName(file.name);
    }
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
        <div className="flex justify-center">
          <p className="text-2xl leading-[38px] font-bold py-10 mx-auto:">
           Unscalpable Tickets
          </p>
        </div>
        <div className="flex flex-col gap-8 items-start w-fit lg:w-[809px] px-8 pb-8 rounded-2xl">
          

        <div className="flex items-center gap-2">
                <span className="text-20">Details</span>
              </div>
              <textarea
                className="w-full p-3 border rounded-md border-gray-300 outline-orange-300 h-[92px]"
                placeholder="Text"
              />

               <div className="flex items-center gap-2">
                <span className="text-20">Upload artwork for NFT Tickets</span>
              </div>
              <div className="w-full border-2 border-gray-300 rounded-md p-6 text-center flex flex-col items-center justify-center gap-6">
                <Image
                  src="/creator/upload-cloud.svg"
                  alt="Upload Cloud"
                  width={44}
                  height={44}
                />
                <div className="flex flex-col gap-[22px]">
                  <div className="flex flex-col gap-[11px]">
                    <p className="text-black text-[14px] leading-[22px] font-medium">
                      Select a file or drag and drop here
                    </p>
                    <p className="text-[#00000070] text-[14px] leading-[22px] font-medium">
                      JPG, PNG, GIF, MP4, WEBM, MP3, WAV, OGG, GLB or GLTF, file
                      size no more than 100MB
                    </p>
                  </div>
                  <label
                    htmlFor="file-upload"
                    className="text-[#F26423] text-[14px] leading-[22px] font-medium px-4 py-1 rounded-md underline"
                  >
                    Upload a file
                  </label>
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    onChange={handleFileChange}
                    accept=".jpg,.png,.gif,.mp4,.webm,.mp3,.wav,.ogg,.glb,.gltf"
                  />
                  <p className="mt-4 text-gray-600">
                    Selected file: {fileName}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-20">Quantity[#]</span>
              </div>
              <input
                type="number"
                className="w-full p-3 border rounded-md border-gray-300 outline-orange-300"
                placeholder="Enter quantity"
                min="0"
                step="1"
              />
        </div>

        <div className="flex justify-center sm:justify-end mt-12">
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
