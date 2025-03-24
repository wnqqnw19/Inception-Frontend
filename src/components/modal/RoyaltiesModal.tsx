"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import RadioButton from "../ui/radio/RadioButton";
import { updateRoyalties } from "@/redux/slices/auctionSlice";
import ModalCancelIcon from "@/assets/images/creator/modal-cancel.svg";

type UpdatedRoyalty = {
  assetId: number;
  labelIndex: number;
  royalty: string;
};

type onCloseProps = {
  onClose: () => void;
  assetId: number;
  labelIndex: number;
  setRoyaltiesText: (text: string) => void;
  updatedRoyalties: (updatedRoyalties: UpdatedRoyalty) => void;
};

const RoyaltiesModal = ({
  onClose,
  assetId,
  labelIndex,
  setRoyaltiesText,
  updatedRoyalties,
}: onCloseProps) => {
  const dispatch = useDispatch();

  const [selectedOption, setSelectedOption] = useState<string>("");
  const [guaranteedPercentage, setGuaranteedPercentage] = useState<number | "">(
    10
  );
  const [standardPercentage, setStandardPercentage] = useState<number | "">(20);

  const [errors, setErrors] = useState({
    guaranteedPercentage: "",
    standardPercentage: "",
  });

  const validatePercentage = (value: number | ""): string => {
    if (value === "") return "This field is required.";
    if (value < 0) return "Percentage cannot be negative.";
    if (value > 100) return "Percentage cannot exceed 100.";
    return "";
  };

  const handlePercentageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: string
  ) => {
    const value = parseFloat(e.target.value);
    const error = validatePercentage(value);

    if (isNaN(value)) {
      if (type === "guaranteed") {
        setGuaranteedPercentage("");
        setErrors((prev) => ({
          ...prev,
          guaranteedPercentage: "Invalid number.",
        }));
      } else {
        setStandardPercentage(20);
        setErrors((prev) => ({
          ...prev,
          standardPercentage: "Invalid number.",
        }));
      }
    } else {
      if (type === "guaranteed") {
        setGuaranteedPercentage(value);
        setErrors((prev) => ({ ...prev, guaranteedPercentage: error }));
      } else {
        setStandardPercentage(value);
        setErrors((prev) => ({ ...prev, standardPercentage: error }));
      }
    }
  };

  const handleClickRadio = (option: string) => {
    setSelectedOption(option);
    if (option === "Guaranteed Royalties") {
      setGuaranteedPercentage("");
      setErrors({ guaranteedPercentage: "", standardPercentage: "" });
    }
  };

  const handleClickDone = () => {
    if (selectedOption === "Guaranteed Royalties") {
      const error = validatePercentage(guaranteedPercentage);
      setErrors((prev) => ({ ...prev, guaranteedPercentage: error }));

      if (error) return;
    }

    const newGuaranteedText = `Guaranteed Creator Royalties: ${guaranteedPercentage} % to creator`;
    const newStandardText = `Standard Creator Royalties: ${standardPercentage} % to creator`;
    const noneText = "No creator royalites";

    let newText = "";

    switch (selectedOption) {
      case "Guaranteed Royalties":
        newText = newGuaranteedText;
        break;
      case "Standard Royalties":
        newText = newStandardText;
        break;
      default:
        newText = noneText;
    }

    setRoyaltiesText(newText);
    updatedRoyalties({ assetId, labelIndex, royalty: newText });
    dispatch(
      updateRoyalties({
        assetId,
        labelIndex,
        newText,
        royalties: {
          guaranteedPercentage:
            selectedOption === "Guaranteed Royalties"
              ? guaranteedPercentage
              : 0,
          standardPercentage:
            selectedOption === "Standard Royalties" ? standardPercentage : 0,
        },
      })
    );

    onClose();
  };

  return (
    <div className="w-full flex justify-center items-center">
      <div className="w-fit px-3 sm:px-6 md:px-16 xl:px-[117px] pt-8 sm:pt-10 pb-5 sm:pb-10 bg-white rounded-2xl border-[1px] relative">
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

        <div className="flex flex-col gap-5 sm:gap-10">
          <div className="flex justify-center">
            <p className="text-2xl leading-[38px] font-bold">Royalties</p>
          </div>
          <div className="flex flex-col lg:flex-row min-w-[300px] w-full lg:w-[809px] border-[#01010133] border-[1px] justify-between p-8 gap-8 rounded-2xl">
            <div className="flex flex-col gap-3 ">
              <div className="flex flex-col gap-1">
                <div className="flex">
                  <div className="flex flex-col gap-[13px]">
                    {/* Guaranteed Royalties Section */}
                    <div className="flex flex-col gap-[14px]">
                      <div className="flex items-center gap-2">
                        <RadioButton
                          label="Guaranteed Royalties"
                          isSelected={selectedOption === "Guaranteed Royalties"}
                          onClick={() =>
                            handleClickRadio("Guaranteed Royalties")
                          }
                        />
                      </div>
                      <div className="flex flex-col gap-[6px] ml-[34px]">
                        <div className="flex flex-col sm:flex-row gap-[13px] sm:items-center">
                          <li className="text-[#010101]">
                            % of each sale to creator:
                          </li>
                          <div className="flex gap-2 w-[140px] h-[29px]">
                            <input
                              type="number"
                              value={guaranteedPercentage}
                              className="w-[129px] p-3 border rounded-md border-gray-300 outline-orange-300"
                              onChange={(e) =>
                                handlePercentageChange(e, "guaranteed")
                              }
                              min="0"
                              max="100"
                              step="1"
                            />
                            <p className="font-normal text-base leading-[26px] text-[#010101]">
                              %
                            </p>
                          </div>
                          {errors.guaranteedPercentage && (
                            <span className="text-red-500 text-sm">
                              {errors.guaranteedPercentage}
                            </span>
                          )}
                        </div>
                        <li className="text-[#010101]">Inception fee: 3%</li>
                      </div>
                    </div>

                    {/* Standard Royalties Section */}
                    <div className="flex flex-col gap-[14px]">
                      <div className="flex items-center gap-2">
                        <RadioButton
                          label="Standard Royalties"
                          isSelected={selectedOption === "Standard Royalties"}
                          onClick={() => handleClickRadio("Standard Royalties")}
                        />
                      </div>
                      <div className="flex flex-col gap-[6px] ml-[34px]">
                        <div className="flex flex-col sm:flex-row gap-[13px] sm:items-center">
                          <li className="text-[#010101]">
                            % of each sale to creator:
                          </li>
                          <div className="flex gap-2 w-[140px] h-[29px]">
                            <input
                              type="number"
                              value={standardPercentage}
                              className="w-[129px] p-3 border rounded-md border-gray-300 outline-orange-300"
                              onChange={(e) =>
                                handlePercentageChange(e, "standard")
                              }
                              min="0"
                              max="100"
                              step="1"
                            />
                            <p className="font-normal text-base leading-[26px] text-[#010101]">
                              %
                            </p>
                          </div>
                          {errors.standardPercentage && (
                            <span className="text-red-500 text-sm">
                              {errors.guaranteedPercentage}
                            </span>
                          )}
                        </div>
                        <li className="text-[#010101]">Inception fee: 2%</li>
                      </div>
                    </div>
                    {/* None */}
                    <div className="flex flex-col gap-[14px]">
                      <div className="flex items-center gap-2">
                        <RadioButton
                          label="None"
                          isSelected={selectedOption === "None"}
                          onClick={() => handleClickRadio("None")}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-7 sm:mt-12">
          <button
            onClick={handleClickDone}
            className="w-[89px] h-[39px] bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] cursor-pointer rounded-full px-6 py-[9px]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoyaltiesModal;
