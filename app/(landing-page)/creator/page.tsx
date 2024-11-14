import Image from "next/image";
import EngageFansImg from "@/app/assets/homepage/engage-fans.png";
import Community from "@/components/Community";
import EndlessPossibilities from "@/components/EndlessPossibilities";

const CreatorPage = () => {
  return (
    <div className="bg-[#FFFEF5] mx-auto mt-[60px] sm:mt-[100px]">
      <div className="w-full mx-auto">
        <section className="flex justify-center">
          <div className="flex flex-col md:flex-row items-center justify-around w-full xl:w-[1320px] h-auto md:h-[810px] bg-[#FFFEF5] py-10 md:py-0 px-4 sm:px-11">
            <div className="flex flex-col gap-6 md:gap-10 max-w-full md:max-w-[450px] lg:max-w-[559px] text-center md:text-left">
              <div className="flex flex-col gap-2 md:gap-4">
                <p className="text-[32px] md:text-[50px] xl:text-[64px] leading-[36px] md:leading-[50px] xl:leading-[70px] font-bold">
                  Engage your fans as you create
                </p>
                <div className="flex flex-col gap-[10px]">
                  <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#010101]">
                    Let your fans and the world watch as you create new works
                    and bid on the assets you create. Customized auctions enable
                    you to sell multiple assets (auction video, jpg, psd, mp3,
                    wav, physical artwork, concert tickets) in one auction
                    including detailed customized copyright rights for each
                    asset.
                  </p>
                  <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#010101]">
                    Inception’s new NFT ensures guaranteed creator royalties
                    upon each secondary sale.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-7 sm:gap-10">
                <div className="flex flex-col gap-2 sm:gap-4 w-full sm:w-[430px] lg:w-[466px]">
                  <div className="w-full p-[1px] bg-gradient-to-r from-[#FEE403] to-[#F26423] rounded-full">
                    <input
                      type="text"
                      className="w-full h-[48px] rounded-full px-4 placeholder-[#949494] focus:outline-none"
                      placeholder="Enter Your Email Address"
                    />
                  </div>
                  <div className="w-full p-[1px] bg-gradient-to-r from-[#FEE403] to-[#F26423] rounded-full">
                    <input
                      type="text"
                      className="w-full h-[48px] rounded-full px-4 placeholder-gray-500 focus:outline-none"
                      placeholder="Intended Auction Types (Music, Art, Business, Talent..."
                    />
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-4 md:gap-[18px] justify-center md:justify-start">
                  <button className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-6 md:px-[34px] py-2 md:py-[11px] text-sm md:text-base leading-5 md:leading-6 font-semibold rounded-full w-full md:w-[127px] h-[46px]">
                    Submit
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 md:mt-0">
              <Image
                src={EngageFansImg}
                alt="Hero Image"
                width={536}
                height={478}
                className="w-full md:w-[536px] h-auto"
              />
            </div>
          </div>
        </section>
        <Community />
        <EndlessPossibilities />
        <section className="flex flex-col md:flex-row items-center justify-around h-auto md:h-[580px] bg-[#FFFEF5] py-16 md:py-0 gap-2 xl:gap-6 relative">
          <div className="flex flex-col gap-6 md:gap-10  text-center md:text-left px-4 z-30">
            <div className="flex flex-col items-center gap-7 md:gap-10 w-full xl:w-[1140px] h-auto md:h-[402px] border-[#EFD702] border-[1px] justify-center px-2 md:px-28 py-10">
              <div className="flex flex-col gap-4 text-center max-w-full md:max-w-[564px]">
                <p className="text-[32px] md:text-[48px] leading-[36px] md:leading-[53px] font-bold text-[#010101]">
                  Embrace the Journey Join Us Now!
                </p>
                <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#010101]">
                  Embrace the journey of endless possibilities. Join us now and
                  become part of a vibrant community that celebrates creativity,
                  knowledge sharing, and meaningful connections.
                </p>
              </div>
              <div className="flex flex-col md:flex-row gap-4 md:gap-[18px] justify-center md:justify-start">
                <button className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-6 md:px-[34px] py-2 md:py-[11px] text-sm md:text-base leading-5 md:leading-6 font-semibold rounded-full w-full md:w-[158px] h-[46px]">
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CreatorPage;
