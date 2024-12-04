"use client";
import Image from "next/image";
import ModalCancelIcon from "@/assets/images/creator/modal-cancel.svg";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateRoyalties } from "@/redux/slices/auctionSlice";

type onCloseProps = {
  onClose: () => void;
  assetId: number;
  labelIndex: number;
  setRoyaltiesText: (text: string) => void;
};

const RoyaltiesModal = ({
  onClose,
  assetId,
  labelIndex,
  setRoyaltiesText,
}: onCloseProps) => {
  const dispatch = useDispatch();
  const [guaranteedPercentage, setGuaranteedPercentage] = useState<number | "">(
    ""
  );
  const [standardPercentage, setStandardPercentage] = useState<number | "">(20);

  const [isGuaranteedChecked, setIsGuaranteedChecked] = useState(false);
  const [isStandardChecked, setIsStandardChecked] = useState(false);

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
    const guaranteedError = isGuaranteedChecked
      ? validatePercentage(guaranteedPercentage)
      : "";
    const standardError = isStandardChecked
      ? validatePercentage(standardPercentage)
      : "";

    setErrors({
      guaranteedPercentage: guaranteedError,
      standardPercentage: standardError,
    });

    const newGuaranteedText = ` Guaranteed Creator Royalties: ${guaranteedPercentage} % to creator`;
    const newStandardText = ` Standard Creator Royalties: ${standardPercentage} % to creator`;
    const bothRoyaltiesText = `Guaranteed Creator Royalties: ${guaranteedPercentage} %,  Standard Creator Royalties: ${standardPercentage} % to creator`;

    if (isGuaranteedChecked) {
      setNewText(newGuaranteedText);
      setRoyaltiesText(newGuaranteedText);
    }

    if (isStandardChecked) {
      setNewText(newStandardText);
      setRoyaltiesText(newStandardText);
    }

    if (isGuaranteedChecked && isStandardChecked) {
      setNewText(bothRoyaltiesText);
      setRoyaltiesText(bothRoyaltiesText);
    }

    if (!guaranteedError && !standardError) {
      dispatch(
        updateRoyalties({
          assetId,
          labelIndex,
          newText: newText,
          royalties: {
            guaranteedPercentage,
            standardPercentage,
          },
        })
      );
      onClose();
    }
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
                <div className="flex">
                  <div className="w-8"></div>
                  <div className="flex flex-col gap-[13px]">
                    {/* Guaranteed Royalties Section */}
                    <div className="flex flex-col gap-[14px]">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={isGuaranteedChecked}
                          onChange={(e) =>
                            setIsGuaranteedChecked(e.target.checked)
                          }
                        />
                        <p className="text-xl leading-9 font-normal text-[#010101]">
                          Guaranteed Royalties
                        </p>
                      </div>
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
                              disabled={!isGuaranteedChecked}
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
                        <input
                          type="checkbox"
                          checked={isStandardChecked}
                          onChange={(e) =>
                            setIsStandardChecked(e.target.checked)
                          }
                        />
                        <p className="text-xl leading-9 font-normal text-[#010101]">
                          Standard Royalties
                        </p>
                      </div>
                      <div className="flex flex-col gap-[6px]">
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
                                handlePercentageChange(
                                  e,
                                  setStandardPercentage,
                                  "standardPercentage"
                                )
                              }
                              min="0"
                              max="100"
                              step="1"
                              disabled={!isStandardChecked}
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
