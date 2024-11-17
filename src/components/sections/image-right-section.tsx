import Image, { StaticImageData } from "next/image";

interface ImageRightSectionProps {
  title: string;
  topContent: string;
  bottomContent: string;
  imgSrc: StaticImageData;
  height: string;
}

const ImageRightSection = ({
  title,
  topContent,
  bottomContent,
  imgSrc,
}: ImageRightSectionProps) => {
  return (
    <section className="flex justify-center">
      <div className={`flex flex-col md:flex-row items-center justify-center max-w-[1440px] h-auto md:h-[810px] bg-white py-10 md:py-0 gap-2 xl:gap-6`}>
        <div className="flex flex-col gap-6 md:gap-10 max-w-full md:max-w-[559px] text-center md:text-left px-4">
          <div className="flex flex-col gap-2 md:gap-[14px]">
            <div className="flex flex-col gap-4  md:max-w-[470px] lg:max-w-[516px]">
              <p className="text-[32px] md:text-[50px] xl:text-[64px] leading-[36px] md:leading-[50px] xl:leading-[70px] font-bold text-[#010101]">
                {title}
              </p>
              <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#010101]">
                {topContent}
              </p>
            </div>
            <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#010101]">
              {bottomContent}
            </p>
          </div>
        </div>

        <div className="mt-8 md:mt-0 px-2 xl:px-0">
          <Image
            src={imgSrc}
            alt={`${title} image`}
            width={581}
            height={451}
            className="w-full md:w-[581px] h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default ImageRightSection;
