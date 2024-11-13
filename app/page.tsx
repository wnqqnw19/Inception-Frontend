import Image from "next/image";
import HiroImg from "@/app/assets/homepage/hiro.png";

export default function Home() {
  return (
    <div className="bg-white text-gray-800mx-auto">
      {/* Hero section */}
      <div className="w-full max-w-[1440px] mx-auto px-4">
        <section className="flex flex-col md:flex-row items-center justify-around h-auto md:h-[810px] bg-[#FFFEF5] py-10 md:py-0">
          <div className="flex flex-col gap-6 md:gap-10 max-w-full md:max-w-[559px] text-center md:text-left">
            <div className="flex flex-col gap-2 md:gap-4">
              <p className="text-[32px] md:text-[50px] xl:text-[64px] leading-[36px] md:leading-[50px] xl:leading-[70px] font-bold">
                Engage your fans as you create
              </p>
              <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#010101]">
                Platform lets creators showcase, auction, and sell multiple
                assets (videos, images, audio, physical art) with customized
                copyright rights.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-4 md:gap-[18px] justify-center md:justify-start">
              <button className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-6 md:px-[34px] py-2 md:py-[11px] text-sm md:text-base leading-5 md:leading-6 font-semibold rounded-full w-full md:w-[190px] h-[46px]">
                Create Auction
              </button>
              <div className="bg-gradient-to-r from-[#F26423] to-[#FEE403] p-px rounded-full w-full md:w-auto">
                <button className="bg-white text-black w-full md:w-[129px] h-[46px] px-6 md:px-[34px] py-2 md:py-[11px] rounded-full text-sm md:text-base leading-5 md:leading-6 font-semibold">
                  Sign up
                </button>
              </div>
            </div>
          </div>
          <div className="mt-8 md:mt-0">
            <Image
              src={HiroImg}
              alt="Hero Image"
              width={300}
              height={310}
              className="w-full md:w-[520px] h-auto"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
