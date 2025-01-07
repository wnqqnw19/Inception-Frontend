"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/assets/images/landing/logo.svg";
import CheckMarkIcon from "@/assets/images/creator/check-mark.svg";

const initialKycCardData = [
  {
    title: "KYC/AML",
    features: [
      { icon: CheckMarkIcon, alt: "Check Mark Icon", text: "Secure" },
      {
        icon: CheckMarkIcon,
        alt: "Check Mark Icon",
        text: "Unlimited buying/selling",
      },
      {
        icon: CheckMarkIcon,
        alt: "Check Mark Icon",
        text: "No personal information stored on Inception",
      },
    ],
    isSelected: true,
  },
  {
    title: "KYC",
    features: [
      { icon: CheckMarkIcon, alt: "Check Mark Icon", text: "Secure" },
      {
        icon: CheckMarkIcon,
        alt: "Check Mark Icon",
        text: "Buy/Sell up to $10,000 per item",
      },
      {
        icon: CheckMarkIcon,
        alt: "Check Mark Icon",
        text: "No personal information stored on Inception",
      },
    ],
    isSelected: false,
  },
  {
    title: "Basic Sign-Up",
    features: [
      { icon: CheckMarkIcon, alt: "Check Mark Icon", text: "Secure" },
      {
        icon: CheckMarkIcon,
        alt: "Check Mark Icon",
        text: "Buy/Sell up to $1,000 per item",
      },
      {
        icon: CheckMarkIcon,
        alt: "Check Mark Icon",
        text: "Personal information stored on Inception",
      },
    ],
    isSelected: false,
  },
];

const SignupTypePage = () => {
  const router = useRouter();
  const [kycCardData, setKycCardData] = useState(initialKycCardData);
  const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(
    null
  );

  const handleClickNextBtn = () => {
    console.log("Selected KYC Card Index:", selectedCardIndex);
    if (selectedCardIndex === 0) {
      router.push(`/auth/kyc_aml`);
    } else if (selectedCardIndex === 1) {
      router.push(`/auth/base_signup`);
    } else if (selectedCardIndex === 2) {
      router.push(`/auth/base_signup`);
    } else {
      console.log("No card selected.");
      return;
    }
  };

  const handleClickSignUpType = (index: number) => {
    const updatedKycCardData = initialKycCardData.map((card, idx) => ({
      ...card,
      isSelected: idx === index,
    }));

    setKycCardData(updatedKycCardData);
    setSelectedCardIndex(index);
  };

  return (
    <>
      {/* Header  */}
      <div className="flex justify-center items-center z-50 fixed top-0 w-full bg-black">
        <div className="flex items-center w-full xl:w-[1440px] max-w-[1440px] mx-auto h-[70px] sm:h-[100px] z-30 px-10 xl:px-[136px] justify-center">
          <Image
            src={Logo}
            alt="Logo"
            className="w-[137px] sm:w-[209px] h-[35px] sm:h-[53px]"
          />
        </div>
      </div>

      {/* Main */}
      <div className="container pt-9 sm:pt-11 mx-auto z-30 relative sm:mt-[100px]">
        <div className="max-w-[1140px] mx-auto px-4 lg:px-0 flex flex-col gap-16">
          <div className="border rounded-2xl border-[#F2642380] w-full h-[171px] p-4 flex flex-col gap-[10px]">
            <span className="flex justify-center items-start bg-[#F26423] px-[6px] py-[2px] gap-1 rounded-[4px] w-fit h-fit text-white text-base leading-[21px] font-medium;">
              To Our Inception Users
            </span>
            <p className="text-16 text-opacity-70">
              U.S. banking laws require identity verification for certain
              transactions on digital asset platforms. While you can freely use
              Inception for transactions under $1,000 (per transaction),
              identity verification is required for larger transactions. We
              believe your intellectual assets will exceed these limits, so we
              encourage you to verify your identity. Our trusted provider
              securely stores your information and shares it with us only if
              needed for compliance or intellectual property matters.
            </p>
          </div>
          <div className="flex flex-col gap-16 justify-center">
            <p className="text-32 text-center">Select Sign-Up Type</p>
            <div className="flex gap-6">
              {kycCardData.map((card, index) => (
                <div
                  key={index}
                  className={`cursor-pointer p-px rounded-2xl ${
                    card.isSelected
                      ? "box-select-gradient-border"
                      : "box-gradient-border"
                  } bg-gradient-to-r from-[#FEE40332] to-[#F2642332] flex justify-center items-center shadow-md`}
                  onClick={() => handleClickSignUpType(index)}
                >
                  <div className="relative w-[364px] h-[250px] p-6 rounded-2xl bg-white text-start flex flex-col gap-6">
                    <p className="text-bold-24">{card.title}</p>
                    <div className="flex flex-col gap-3">
                      {card.features.map((feature, index) => (
                        <div
                          key={index}
                          className="flex gap-[10px] items-start"
                        >
                          <Image
                            src={feature.icon}
                            alt={feature.alt}
                            width={24}
                            height={24}
                            className="min-w-6"
                          />
                          <p className="text-normal-18 max-w-[227px]">
                            {feature.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="w-full flex justify-end md:pr-[174px] xl:pr-0">
              <div className="flex justify-center lg:justify-end items-end gap-6 my-[40px] sm:my-[45px]">
                <button className="next-button" onClick={handleClickNextBtn}>
                  Next
                  <Image
                    src="/creator/next-arrow.svg"
                    alt="Previous Icon"
                    width={24}
                    height={24}
                    className="w-5 sm:w-6"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignupTypePage;
