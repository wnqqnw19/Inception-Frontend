"use client";

import Image from "next/image";
import HeroImg from "@/app/assets/homepage/hero.png";
import ServiceFeatureCard from "@/components/ServiceFeatureCard";
import MarketingSkechesImg from "@/app/assets/homepage/making-skeches.png";
import GuiterImg from "@/app/assets/homepage/guiter-back.png";
import Features from "@/data/Services";
import MusicFansImg from "@/app/assets/homepage/music-fans.png";
import FirstStepIcon from "@/app/assets/homepage/how-it-wroks/first-step.svg";
import SecondStepIcon from "@/app/assets/homepage/how-it-wroks/second-step.svg";
import ThirdStepIcon from "@/app/assets/homepage/how-it-wroks/third-step.svg";
import StepLineIcon from "@/app/assets/homepage/how-it-wroks/step-line.svg";
import TopCreators from "@/data/TopCreators";
import LiveAuctionBackImg from "@/app/assets/homepage/live-auctions/live-auction-back.png";
import AuctionList from "@/components/AuctionCard";
import AuctionCardItems from "@/data/auctionCardItems";
import LargeFlowIcon from "@/app/assets/homepage/live-auctions/large-flow.svg";
import SmallFlowIcon from "@/app/assets/homepage/live-auctions/small-flow.svg";
import FAQAccodition from "@/components/FAQAccodition";
import VideoRunIcon from "@/app/assets/homepage/video-run.png";

import faqItems from "@/data/FAQItems";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const handleCreateAuction = () => {
    router.push("/auction");
  };

  return (
    <div className="bg-[#FFFEF5] mx-auto mt-[100px]">
      <div className="w-full mx-auto">
        <section className="flex justify-center">
          <div className="flex flex-col md:flex-row items-center justify-around w-full xl:w-[1320px] h-auto md:h-[810px] bg-[#FFFEF5] py-10 md:py-0 px-6">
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
                <button
                  onClick={handleCreateAuction}
                  className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-6 md:px-[34px] py-2 md:py-[11px] text-sm md:text-base leading-5 md:leading-6 font-semibold rounded-full w-full md:w-[190px] h-[46px]"
                >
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
                src={HeroImg}
                alt="Hero Image"
                width={300}
                height={310}
                className="w-full md:w-[520px] h-auto"
              />
            </div>
          </div>
        </section>
        <section className="flex justify-center bg-[black]">
          <div className="flex flex-col md:flex-row items-center justify-around w-[1440px] h-auto md:h-[810px] py-10 md:py-0 gap-2 xl:gap-6">
            <div className="mt-8 md:mt-0 px-2 xl:px-0 ml-0 xl:ml-[130px]">
              <Image
                src={MarketingSkechesImg}
                alt="Hero Image"
                width={552}
                height={451}
                className="w-full md:w-[552px] h-auto"
              />
            </div>
            <div className="flex flex-col gap-6 md:gap-10 max-w-full md:max-w-[559px] text-center md:text-left px-4 xl:mr-[140px]">
              <div className="flex flex-col gap-2 md:gap-[14px]">
                <div className="flex flex-col gap-4  md:max-w-[516px]">
                  <p className="text-[32px] md:text-[50px] xl:text-[64px] leading-[36px] md:leading-[50px] xl:leading-[70px] font-bold text-white">
                    About us
                  </p>
                  <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-white">
                    We are a dynamic team of artists, tech enthusiasts, and
                    industry experts who have come together to create a
                    groundbreaking platform that combines the best elements of
                    live video streaming, NFT auctions, and collaborative
                    engagement. Our goal is to provide a space where creators
                    can make unique content, connect with their audiences in
                    unprecedented ways, and take control of their artistic
                    journey.
                  </p>
                </div>
                <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#FFFFFF]">
                  Inception was born from a passionate belief that artists and
                  creators should have the freedom to share their work, connect
                  with fans.
                </p>
              </div>

              <div className="flex flex-col md:flex-row gap-4 md:gap-[18px] justify-center md:justify-start">
                <button className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-6 md:px-[34px] py-2 md:py-[11px] text-sm md:text-base leading-5 md:leading-6 font-semibold rounded-full w-full md:w-[190px] h-[46px]">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col md:flex-row items-center justify-around h-auto md:h-[580px] bg-[#FFFEF5] py-16 md:py-0 gap-2 xl:gap-6 relative">
          <div className="absolute top-[40px] z-20">
            <Image
              src={GuiterImg}
              alt="Hero Image"
              width={1030}
              height={509}
              className="w-full md:w-[800px] lg:w-[1030px] h-auto"
            />
          </div>
          <div className="flex flex-col gap-6 md:gap-10  text-center md:text-left px-4 z-30">
            <div className="flex flex-col items-center gap-7 md:gap-10">
              <div className="flex flex-col gap-4 text-center max-w-full md:max-w-[660px]">
                <p className="text-[32px] md:text-[48px] leading-[36px] md:leading-[53px] font-bold text-[#010101]">
                  Announcing new concert every week
                </p>
                <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#010101]">
                  Get ready for an incredible experience! We are thrilled to
                  announce that we will be bringing you a brand new concert
                  every week. Prepare for unforgettable performances and
                  thrilling live music moments. Stay tuned!
                </p>
              </div>
              <div className="flex flex-col md:flex-row gap-4 md:gap-[18px] justify-center md:justify-start">
                <button className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-6 md:px-[34px] py-2 md:py-[11px] text-sm md:text-base leading-5 md:leading-6 font-semibold rounded-full w-full md:w-[149px] h-[46px]">
                  Get Ticket
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col md:flex-row h-auto lg:h-[1061px] justify-center bg-[black] gap-2 xl:gap-6">
          <div className="flex flex-col xl:px-[150px] pt-20 xl:pt-[150px] xl:gap-[45px] text-center pb-10">
            <p className="text-[32px] md:text-[48px] leading-[36px] md:leading-[53px] font-bold text-[#FFFFFF]">
              Our services
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {Features.map((feature, index) => (
                <ServiceFeatureCard
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="flex flex-col md:flex-row h-auto lg:h-[980px] justify-center bg-white gap-2 xl:gap-6">
          <div className="flex flex-col gap-8 xl:gap-[45px] text-center xl:px-[150px] pt-20 xl:pt-[150px] pb-20 xl:pb-0 ">
            <p className="text-[32px] md:text-[48px] leading-[36px] md:leading-[53px] font-bold text-black">
              See our Creative Journey
            </p>
            <div className="relative">
              <Image
                src={MusicFansImg}
                alt="Creative Journey Image"
                width={1140}
                height={642}
              />
              <Image
                src={VideoRunIcon}
                alt="Creative Journey Image"
                width={73}
                height={73}
                className="absolute top-1/2 -translate-x-1/2 left-1/2 -translate-y-1/2"
              />
            </div>
          </div>
        </section>

        <section className="flex flex-col md:flex-row h-auto lg:h-[650px] justify-center bg-[black] gap-2 xl:gap-6">
          <div className="flex flex-col px-5 lg:px-[150px] pt-20 xl:pt-[150px] pb-20 gap-10 xl:gap-[56px] text-center">
            <p className="text-[32px] md:text-[48px] leading-[36px] md:leading-[53px] font-bold text-[#FFFFFF]">
              How it works
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-2 lg:gap-[35px]">
              <div className="flex flex-col rounded-[15px] gap-7 justify-end items-center">
                <Image
                  src={FirstStepIcon}
                  alt="Step 1"
                  width={182}
                  height={179}
                />
                <div className="flex flex-col text-center gap-2">
                  <p className="text-2xl leading-9 font-semibold text-[#FAFAFA]">
                    Step 1
                  </p>
                  <p className="text-base leading-6 font-normal text-[#FAFAFA] lg:max-w-[205px]">
                    A video of the musician creating a new song
                  </p>
                </div>
              </div>
              <Image
                src={StepLineIcon}
                alt=""
                width={148}
                height={5}
                className="hidden sm:block mb-[70px] w-12 md:w-24 xl:w-[148px]"
              />
              <div className="flex flex-col rounded-[15px] gap-7 justify-end items-center">
                <Image
                  src={SecondStepIcon}
                  alt="Step 1"
                  width={182}
                  height={179}
                />
                <div className="flex flex-col text-center gap-[5px]">
                  <p className="text-2xl leading-9 font-semibold text-[#FAFAFA]">
                    Step 2
                  </p>
                  <p className="text-base leading-6 font-normal text-[#FAFAFA] xl:max-w-[180px]">
                    An mp3 of the completed song
                  </p>
                </div>
              </div>
              <Image
                src={StepLineIcon}
                alt=""
                width={148}
                height={5}
                className="hidden sm:block mb-[70px] w-12 md:w-24 lg:w-[148px]"
              />
              <div className="flex flex-col rounded-[15px] gap-7 justify-end items-center">
                <Image
                  src={ThirdStepIcon}
                  alt="Step 1"
                  width={182}
                  height={179}
                />
                <div className="flex flex-col text-center gap-2">
                  <p className="text-2xl leading-9 font-semibold text-[#FAFAFA]">
                    Step 3
                  </p>
                  <p className="text-base leading-6 font-normal text-[#FAFAFA] xl:max-w-[150px]">
                    A ticket to an upcoming concert.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col md:flex-row items-center justify-center h-auto xl:h-[761px] bg-[#FFFEF5]">
          <div className="flex flex-col gap-5 sm:gap-[45px] text-center py-16 sm:py-24 xl:py-[150px]">
            <p className="text-3xl md:text-4xl lg:text-5xl leading-[53px] font-bold">
              Top Creators
            </p>
            <div className="flex flex-col justify-center items-center">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 p-4 ">
                {TopCreators.map((user, index) =>
                  user.name === "Theresa Webb" ? (
                    <div
                      key={index}
                      className="w-full p-px bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-[15px]"
                    >
                      <div className="w-full bg-white rounded-[15px]">
                        <div className="flex items-center justify-between w-full md:w-[558px] px-4 py-2 sm:py-4 shadow-md bg-[#9F9F9F20] rounded-[15px]">
                          <div className="flex gap-2 items-center">
                            {" "}
                            <div className="relative w-16 sm:w-[74px] h-16 sm:h-[74px] rounded-full overflow-hidden mr-4">
                              <Image
                                src={user.imageSrc}
                                alt={user.name}
                                fill
                                className="object-cover rounded-full"
                              />
                            </div>
                            <div className="flex-1 text-start">
                              <p className="font-semibold text-[18px] leading-[27px] text-[#010101]">
                                {user.name}
                              </p>
                              <p className="bg-gradient-to-r from-[#F26423] to-[#FEE403] inline-block text-transparent bg-clip-text text-base leading-6 font-normal mt-1">
                                {user.ethAmount} ETH
                              </p>
                            </div>
                          </div>
                          <p
                            className={`font-semibold ${
                              user.change > 0
                                ? "text-green-500"
                                : "text-red-500"
                            }`}
                          >
                            {user.change > 0 ? `+${user.change}` : user.change}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      key={index}
                      className="flex items-center justify-between w-full md:w-[558px] px-4 py-2 sm:py-4 shadow-md bg-[#9F9F9F20] border-[1px] border-[#DCDCDC80] rounded-[15px]"
                    >
                      <div className="flex gap-2 items-center">
                        {" "}
                        <div className="relative w-16 sm:w-[74px] h-16 sm:h-[74px] rounded-full overflow-hidden mr-4">
                          <Image
                            src={user.imageSrc}
                            alt={user.name}
                            fill
                            className="object-cover rounded-full"
                          />
                        </div>
                        <div className="flex-1 text-start">
                          <p className="font-semibold text-[18px] leading-[27px] text-[#010101]">
                            {user.name}
                          </p>
                          <p className="bg-gradient-to-r from-[#F26423] to-[#FEE403] inline-block text-transparent bg-clip-text text-base leading-6 font-normal mt-1">
                            {user.ethAmount} ETH
                          </p>
                        </div>
                      </div>
                      <p
                        className={`font-semibold ${
                          user.change > 0 ? "text-green-500" : "text-red-500"
                        }`}
                      >
                        {user.change > 0 ? `+${user.change}` : user.change}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="w-full flex justify-center bg-black relative">
          <Image
            src={LiveAuctionBackImg}
            alt="Live Auction Background"
            className="w-full h-full absolute top-0 left-0 z-20"
          />
          <div className="flex flex-col md:flex-row max-w-[1440px] h-auto lg:h-[902px] justify-center bg-black gap-2 xl:gap-6 relative">
            <div className="pt-[100px] sm:pt-[150px] pb-[100px] flex flex-col gap-[45px] z-30">
              <p className="text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center">
                Live Auctions
              </p>
              <div className="flex flex-col items-center gap-[45px]">
                <div className="flex gap-6">
                  <AuctionList items={AuctionCardItems} />
                </div>
                <div className="flex gap-[7px]">
                  <Image
                    src={LargeFlowIcon}
                    alt="Large flow"
                    width={54}
                    height={11}
                  />
                  <Image
                    src={SmallFlowIcon}
                    alt="Large flow"
                    width={19}
                    height={11}
                  />
                  <Image
                    src={SmallFlowIcon}
                    alt="Large flow"
                    width={19}
                    height={11}
                  />
                  <Image
                    src={SmallFlowIcon}
                    alt="Large flow"
                    width={19}
                    height={11}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col md:flex-row h-auto md:h-[810px] pt-[100px] sm:pt-[150px] pb-10 sm:pb-0">
          <div className="flex flex-col mx-auto gap-11 sm:gap-[65px]">
            <p className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#010101] text-center">
              Frequently asked questions
            </p>
            <FAQAccodition items={faqItems} />{" "}
          </div>
        </section>
      </div>
    </div>
  );
}
