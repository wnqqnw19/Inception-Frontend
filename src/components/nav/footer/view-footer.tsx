import Image from "next/image";
import FooterLogo from "@/assets/images/footer_logo.svg";
import LinkedInSvg from "@/assets/images/linkedin.svg";
import InstagramSvg from "@/assets/images/Instagram.svg";
import FacebookSvg from "@/assets/images/facebook.svg";

export default function ViewFooter() {
  return (
    // <div className="w-full h-[149px] bg-[#f3f1d6] mt-[50px] absolute bottom-0">
    <div className="w-full h-[149px] bg-[#f3f1d6] mt-3">
      <div className="flex justify-between items-center w-full h-[100px]">
        <Image
          src={FooterLogo}
          alt="Logo"
          className="ml-5 sm:ml-20 w-[180px] sm:w-[209px] h-[50px] sm:h-[53px]"
        />
        <div className="flex gap-1 sm:gap-4 mr-2 sm:mr-9">
          <Image
            src={FacebookSvg}
            alt="Facebook Svg"
            className="w-[43px] sm:w-[46px] h-[43px] sm:h-[46px]"
          />
          <Image
            src={InstagramSvg}
            alt="Instagram Svg"
            className="w-[43px] sm:w-[46px] h-[43px] sm:h-[46px]"
          />
          <Image
            src={LinkedInSvg}
            alt="LinkedIn Svg"
            className="w-[43px] sm:w-[46px] h-[43px] sm:h-[46px]"
          />
        </div>
      </div>
      <div className="w-full text-center px-2">
        <div className="px-5 bg-[#707070] h-[1px]"></div>
        <p className="font-inter text-sm sm:text-lg font-normal leading-[26px] text-[#918e8e] pt-3">
          Copyright 2024 Inception, All rights reserved
        </p>
      </div>
    </div>
  );
}
