"use client";
import Image from "next/image";
import ModalCancelIcon from "@/assets/images/creator/modal-cancel.svg";
import RadioButton from "../ui/radio/RadioButton";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { updateRoyalties } from "@/redux/slices/auctionSlice";

type onCloseProps = {
  onClose: () => void;
  assetId: number;
  labelIndex: number;
};

const RoyaltiesModal = ({ onClose, assetId, labelIndex }: onCloseProps) => {
  const dispatch = useDispatch();

  const [selectedRadioOption, setSeletedRadioOption] = useState<
    "Yes" | "No" | null
  >(null);
  const [guaranteedPercentage, setGuaranteedPercentage] = useState<number | "">(
    ""
  );
  const [standardPercentage, setStandardPercentage] = useState<number | "">("");

  const [newText, setNewText] = useState("");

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

  const handleDoneClick = () => {
    if (selectedRadioOption === "Yes") {
      const guaranteedError = validatePercentage(guaranteedPercentage);
      const standardError = validatePercentage(standardPercentage);

      setErrors({
        guaranteedPercentage: guaranteedError,
        standardPercentage: standardError,
      });

      const newText = `Creator Royalties – Guaranteed Royalties ${guaranteedPercentage} % to creator`;

      if (!guaranteedError && !standardError) {
        dispatch(
          updateRoyalties({
            assetId,
            labelIndex,
            newText: newText,
            royalties: {
              guaranteedPercentage,
              standardPercentage,
              selectedRadioOption,
            },
          })
        );
        onClose();
      }
    } else {
      const newText = "No Creator Royalties";
      dispatch(
        updateRoyalties({
          assetId,
          labelIndex,
          newText: newText,
          royalties: {
            guaranteedPercentage,
            standardPercentage,
            selectedRadioOption,
          },
        })
      );
      onClose();
    }
  };

  const handleRadioSelect = (option: "Yes" | "No") => {
    setSeletedRadioOption(option);
    setErrors({ guaranteedPercentage: "", standardPercentage: "" });
  };

  const handlePercentageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setPercentage: React.Dispatch<React.SetStateAction<number | "">>,
    fieldName: "guaranteedPercentage" | "standardPercentage"
  ) => {
    const value = parseFloat(e.target.value);
    const error = validatePercentage(value);

    if (isNaN(value)) {
      setPercentage("");
      setErrors((prev) => ({ ...prev, [fieldName]: "Invalid number." }));
    } else {
      setPercentage(value);
      setErrors((prev) => ({ ...prev, [fieldName]: error }));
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

        <div className="flex flex-col gap-10">
          <div className="flex justify-center">
            <p className="text-2xl leading-[38px] font-bold">Royalties</p>
          </div>
          <div className="flex flex-col lg:flex-row min-w-[300px] w-full lg:w-[809px] border-[#01010133] border-[1px] justify-between p-8 gap-8 rounded-2xl">
            <div className="flex flex-col gap-3 ">
              <div className="flex flex-col gap-1">
                <RadioButton
                  label="Yes"
                  isSelected={selectedRadioOption === "Yes"}
                  onClick={() => handleRadioSelect("Yes")}
                />
                {selectedRadioOption === "Yes" && (
                  <div className="flex">
                    <div className="w-8"></div>
                    <div className="flex flex-col gap-[13px]">
                      <div className="flex flex-col gap-[14px]">
                        <p className="text-xl leading-9 font-normal text-[#010101]">
                          Guaranteed Royalties
                        </p>
                        <div className="flex flex-col gap-[6px]">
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
                                  handlePercentageChange(
                                    e,
                                    setGuaranteedPercentage,
                                    "guaranteedPercentage"
                                  )
                                }
                                min="1"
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

                      <div className="flex flex-col gap-[14px]">
                        <p className="text-xl leading-9 font-normal text-[#010101]">
                          Standard Royalties
                        </p>
                        <div className="flex flex-col gap-[6px]">
                          <div className="flex flex-col sm:flex-row  gap-[13px] sm:items-center">
                            <li className="text-[#010101]">
                              % of each sale to creator:
                            </li>
                            <div className="flex gap-2 w-[140px] h-[29px]">
                              <input
                                type="number"
                                value={standardPercentage}
                                className="w-[129px] p-3 border rounded-md border-gray-300 outline-orange-300"
                                onChange={(e) =>
                                  handlePercentageChange(
                                    e,
                                    setStandardPercentage,
                                    "standardPercentage"
                                  )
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
                                {errors.standardPercentage}
                              </span>
                            )}
                          </div>
                          <li className="text-[#010101]">Inception fee: 2%</li>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                {" "}
                <RadioButton
                  label="No"
                  isSelected={selectedRadioOption === "No"}
                  onClick={() => handleRadioSelect("No")}
                />
              </div>
            </div>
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

export default RoyaltiesModal;
