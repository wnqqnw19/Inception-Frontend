"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import GuiterBackgroundImg from "@/assets/images/landing/homepage/guiter-background.png";
import MusicFansImg from "@/assets/images/landing/homepage/music-fans.png";
import VideoRunningBtnIcon from "@/assets/images/landing/homepage/video-runnig-btn.png";
import FirstStepIcon from "@/assets/images/landing/homepage/first-step.svg";
import SecondStepIcon from "@/assets/images/landing/homepage/second-step.svg";
import ThirdStepIcon from "@/assets/images/landing/homepage/third-step.svg";
import StepLineIcon from "@/assets/images/landing/homepage/step-line.svg";
import { homepage_about } from "@/data/landing-pages";
import top_creators from "@/data/top-creators";
import auction_card_items from "@/data/auction-card-items";
import faqItems from "@/data/faq-items";
import service_features from "@/data/service-features";
import LiveAuctionBackImg from "@/assets/images/landing/homepage/live-auction-back.png";
import LargeFlowIcon from "@/assets/images/landing/homepage/large-flow.svg";
import SmallFlowIcon from "@/assets/images/landing/homepage/small-flow.svg";
import HomepageServiceImg from "@/assets/images/landing/homepage-service.png";
import HeroBackgroundImg from "@/assets/images/landing/hero-background.png";
import SectionWithBtnSection from "@/components/sections/section-withbtn";
import ServiceFeatureCard from "@/components/ui/FeatureCard";
import AuctionCardList from "@/components/ui/AuctionCardList";
import FAQAccordition from "@/components/ui/FAQAccordition";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BeatLoader, FadeLoader } from "react-spinners";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { useWeb3Auth } from "@web3auth/modal-react-hooks";
import { Suspense } from "react";
export default function Home() {
  const router = useRouter();
  const [userRole, setUserRole] = useState<string | null>("");

  const loading = useSelector((state: RootState) => state.auth.loading);

  const handleCreateAuction = () => {
    if (userRole === "Creator") {
      router.push("/auction/create");
    } else if (userRole === "Buyer") {
      toast.error("You are a Buyer. You can't access");
      return;
    }
  };

  const handleBrowseAuction = () => {
    if (userRole === "Buyer") {
      router.push("/auction/bidder");
    } else if (userRole === "Creator") {
      toast.error("You are a Creator, you can't access");
      return;
    }
  };

  return (
    <>
      {loading ? (
        <div className="w-full h-[80vh] flex justify-center items-center">
          <BeatLoader
            color="#36d7b7"
            loading={true}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
        </div>
      ) : (
        <Suspense
          fallback={
            <FadeLoader
              height={10}
              width={3}
              radius={1}
              color="#36d7b7"
              loading={true}
              aria-label="Loading Spinner"
              data-testid="loader"
            />
          }
        >
          <div className="w-full bg-[#FFFEF5] mx-auto mt-[70px] sm:mt-[100px]">
            {" "}
            <ToastContainer
              autoClose={2000}
              closeOnClick
              hideProgressBar={true}
              draggable
            />
            <section className="flex justify-center relative w-full">
              <Image
                src={HeroBackgroundImg}
                alt="Hero Background Image"
                className="absolute top-0 left-0 w-full h-full z-20 backdrop-blur-xl"
              />
              <div className="flex flex-col md:flex-row items-center justify-start w-full xl:w-[1320px] h-auto md:h-[810px] py-10 md:py-0 px-3 lg:pl-20 z-30">
                <div className="flex flex-col gap-6 md:gap-10 max-w-full md:max-w-[625px] text-center md:text-left">
                  <div className="flex flex-col gap-2 md:gap-4">
                    <p
                      className="text-[32px] md:text-[50px] xl:text-[64px] leading-[36px] md:leading-[50px] xl:leading-[70px] font-bold text-[#F8F2DA] drop-shadow-[0px_4px_10.2px_#000]"
                      style={{
                        textShadow:
                          "-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000",
                      }}
                    >
                      Monetize creativity. Engage fans. Bid live.
                    </p>
                    <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#F8F2DA] max-w-[415px]">
                      Inception is a live marketplace connecting <br /> creators
                      with collectors through real-time auctions.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 md:gap-[18px] justify-center md:justify-start">
                    <button
                      onClick={handleCreateAuction}
                      className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-6 md:px-[34px] py-2 md:py-[11px] text-sm md:text-base leading-5 md:leading-6 font-semibold rounded-full w-full md:w-[190px] h-[46px]"
                    >
                      Create Auction
                    </button>
                    <div className="bg-gradient-to-r from-[#F26423] to-[#FEE403] p-px rounded-full w-full md:w-auto">
                      <button
                        onClick={handleBrowseAuction}
                        className="bg-white w-full md:w-[203px] h-[46px] px-6 md:px-[34px] py-2 md:py-[11px] rounded-full "
                      >
                        <span className="bg-gradient-to-r from-[#FEE403] to-[#F26423] inline-block text-transparent bg-clip-text text-sm md:text-base leading-5 md:leading-6 font-semibold">
                          Browse Auctions
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <SectionWithBtnSection
              title={homepage_about[0].title}
              topContent={homepage_about[0].topContent}
              bottomContent={homepage_about[0].bottomContent}
              btnContent={homepage_about[0].btnContent}
              bgColor={homepage_about[0].bgColor}
              textColor={homepage_about[0].textColor}
              imgSrc={homepage_about[0].imgSrc}
            />
            <section className="flex flex-col md:flex-row items-center justify-around h-auto md:h-[580px] py-16 md:py-0 gap-2 xl:gap-6 relative">
              <div className="absolute top-[40px] z-20">
                <Image
                  src={GuiterBackgroundImg}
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
                    <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#010101] max-w-[620px]">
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
            <section className="flex flex-col md:flex-row h-auto lg:h-[1061px] justify-center bg-[black] gap-2 xl:gap-6 relative">
              <Image
                src={HomepageServiceImg}
                alt="Service Background Image"
                className="absolute top-0 left-0 w-full h-full object-cover opacity-[12%] hidden md:block z-20"
              />
              <div className="flex flex-col xl:px-[150px] pt-20 xl:pt-[150px] xl:gap-[45px] text-center pb-10 relative z-30">
                <p className="text-[32px] md:text-[48px] leading-[36px] md:leading-[53px] font-bold text-[#FFFFFF]">
                  Our services
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {service_features.map((feature, index) => (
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
                    src={VideoRunningBtnIcon}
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
            <section className="flex flex-col md:flex-row items-center justify-center h-auto xl:h-[761px]">
              <div className="flex flex-col gap-5 sm:gap-[45px] text-center py-16 sm:py-24 xl:py-[150px]">
                <p className="text-3xl md:text-4xl lg:text-5xl leading-[53px] font-bold">
                  Top Creators
                </p>
                <div className="flex flex-col justify-center items-center">
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 p-4 ">
                    {top_creators.map((user, index) =>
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
                                {user.change > 0
                                  ? `+${user.change}`
                                  : user.change}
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
                              user.change > 0
                                ? "text-green-500"
                                : "text-red-500"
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
                      <AuctionCardList items={auction_card_items} />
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
                <FAQAccordition items={faqItems} />{" "}
              </div>
            </section>
          </div>
        </Suspense>
      )}
    </>
  );
}
