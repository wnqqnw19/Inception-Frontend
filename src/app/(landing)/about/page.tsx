import Image from "next/image";
import MeetingImg from "@/app/assets/images/landing/about/meeting.png";

import LogoLeftIcon from "@/app/assets/images/landing/about/logo-left.png";
import LogoRightIcon from "@/app/assets/images/landing/about/logo-right.png";
import DancingImg from "@/app/assets/images/landing/about/dancing.png";

import FAQAccordition from "@/components/FAQAccordition";
import faqItems from "@/data/faq_items";
import ImageRightSection from "@/components/sections/image-right-section";

import { brand_story } from "@/data/landing-pages";

const AboutUsPage = () => {
  return (
    <div className="bg-white mx-auto mt-[70px] sm:mt-0">
      <div className="w-full mx-auto">
        <section className="flex items-center relative h-auto md:h-[435px] py-10 md:py-0">
          <Image
            src={MeetingImg}
            alt="Meeting Image"
            height={435}
            className="w-full h-auto md:h-full object-cover absolute top-0 left-0 z-20"
          />
          <div className="w-full flex justify-center items-center z-30 relative">
            <p className="text-3xl md:text-[80px] leading-tight md:leading-[88px] font-bold text-white text-center px-4 md:px-0">
              About us
            </p>
          </div>
        </section>

        <ImageRightSection
          title={brand_story[0].title}
          topContent={brand_story[0].topContent}
          bottomContent={brand_story[0].bottomContent}
          imgSrc={brand_story[0].imgSrc}
        />

        <section className="flex justify-center bg-black relative">
          <div className="absolute top-1/2 -translate-y-1/2 left-0 z-20">
            <Image
              src={LogoLeftIcon}
              alt="Hero Image"
              width={315}
              height={341}
              className="w-[150px] md:w-[315px] h-auto"
            />
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-0 z-20">
            <Image
              src={LogoRightIcon}
              alt="Hero Image"
              width={315}
              height={341}
              className="w-[150px] md:w-[315px] h-auto"
            />
          </div>
          <div className="max-w-[1440px] flex flex-col md:flex-row items-center justify-around h-auto md:h-[580px] bg-[#010101] py-16 md:py-0 gap-2 xl:gap-6 relative">
            <div className="flex flex-col gap-6 md:gap-10  text-center md:text-left px-4 z-30">
              <div className="flex flex-col items-center gap-7 md:gap-10">
                <div className="flex flex-col gap-4 text-center max-w-full md:max-w-[660px]">
                  <p className="text-[32px] md:text-[48px] leading-[36px] md:leading-[53px] font-bold text-[#FAFAFA]">
                    Mission Statement
                  </p>
                  <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#FAFAFA]">
                    Our mission is to revolutionize the way artists and creators
                    bring their visions to life, by providing them with a
                    powerful platform that enables them to monetize their work,
                    engage with their fans, and retain control over their
                    artistic rights. We strive to empower artists, nurture their
                    talents, and create a sustainable ecosystem where creativity
                    thrives.
                  </p>
                </div>
                <div className="flex flex-col md:flex-row gap-4 md:gap-[18px] justify-center md:justify-start">
                  <button className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-6 md:px-[34px] py-2 md:py-[11px] text-sm md:text-base leading-5 md:leading-6 font-semibold rounded-full w-full md:w-[161px] h-[46px]">
                    Get Started
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="flex justify-center">
          {" "}
          <div className="flex flex-col md:flex-row max-w-[1440px] items-center justify-around h-auto md:h-[600px] bg-white py-10 md:py-0 gap-2 xl:gap-6">
            <div className="mt-8 md:mt-0 px-2 xl:px-0 ml-0 xl:ml-[130px]">
              <Image
                src={DancingImg}
                alt="Hero Image"
                width={552}
                height={451}
                className="w-full md:w-[552px] h-auto"
              />
            </div>
            <div className="flex flex-col gap-6 md:gap-10 max-w-full md:max-w-[559px] text-center md:text-left px-4 xl:mr-[140px]">
              <div className="flex flex-col gap-2 md:gap-[14px]">
                <div className="flex flex-col gap-4  md:max-w-[516px]">
                  <p className="text-[32px] md:text-[50px] xl:text-[64px] leading-[36px] md:leading-[50px] xl:leading-[70px] font-bold text-[#010101]">
                    Our vision
                  </p>
                  <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#010101]">
                    We envision a world where artists are not bound by
                    traditional barriers, where the creation and appreciation of
                    art are democratized, and where creators are valued for
                    their unique contributions. We aim to be the catalyst for
                    this transformation, fostering a global community that
                    celebrates the diversity and beauty of artistic expression.
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-4 md:gap-[18px] justify-center md:justify-start">
                <button className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-6 md:px-[34px] py-2 md:py-[11px] text-sm md:text-base leading-5 md:leading-6 font-semibold rounded-full w-full md:w-[190px] h-[46px]">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col md:flex-row h-auto md:h-[810px] bg-[#FFFEF5] pt-11 sm:pt-20 pb-10 sm:pb-0">
          <div className="flex flex-col mx-auto gap-11 sm:gap-[65px]">
            <p className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#010101] text-center">
              Frequently asked questions
            </p>
            <FAQAccordition items={faqItems} />{" "}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutUsPage;
