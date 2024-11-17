import Image, { StaticImageData } from "next/image";
import { GradientButton } from "../ui/gradient-button";

interface SectionWithBtnSectionProps {
  imgSrc: StaticImageData;
  title: string;
  topContent: string;
  bottomContent: string;
  bgColor: string;
  textColor: string;
  btnContent: string;
}

const SectionWithBtnSection = ({
  title,
  topContent,
  bottomContent,
  imgSrc,
  bgColor,
  textColor,
  btnContent,
}: SectionWithBtnSectionProps) => {
  return (
    <section className={`flex justify-center bg-${bgColor}`}>
      <div className="flex flex-col md:flex-row items-center justify-around w-[1440px] h-auto md:h-[810px] py-10 md:py-0 gap-2 xl:gap-6">
        <div className="mt-8 md:mt-0 px-2 xl:px-0 ml-0 xl:ml-[130px]">
          <Image
            src={imgSrc}
            alt="Hero Image"
            width={552}
            height={451}
            className="w-full md:w-[552px] h-auto"
          />
        </div>
        <div className="flex flex-col gap-6 md:gap-10 max-w-full md:max-w-[559px] text-center md:text-left px-4 xl:mr-[140px]">
          <div
            className={`flex flex-col gap-2 md:gap-[14px] text-${textColor}`}
          >
            <div className="flex flex-col gap-4  md:max-w-[516px]">
              <p className="text-[32px] md:text-[50px] xl:text-[64px] leading-[36px] md:leading-[50px] xl:leading-[70px] font-bold">
                {title}
              </p>
              <p className="text-sm md:text-base leading-5 md:leading-6 font-normal">
                {topContent}
              </p>
            </div>
            <p className="text-sm md:text-base leading-5 md:leading-6 font-normal">
              {bottomContent}
            </p>
          </div>

          <GradientButton content={btnContent} />
        </div>
      </div>
    </section>
  );
};

export default SectionWithBtnSection;
