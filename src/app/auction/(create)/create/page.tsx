"use client";

import Image from "next/image";
import VideoTypeSection from "@/components/auctions/VideoType";
import ProgressBar from "@/components/ProgressBar";
import VideoContentCategory from "@/components/ui/VideoContentCategory";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";
import ChooseItemsSection from "@/components/auctions/ChooseItems";
import VideoContentSection from "@/components/auctions/VideoContent";
import { useRef, useState } from "react";
import CulinaryArtStyleSection from "@/components/auctions/CulinaryArtStyle";
import ChooseSportsSection from "@/components/auctions/ChooseSports";
import LiveCreationSection from "@/components/auctions/LiveCreation";
import ChooseItemsToAuctionSection from "@/components/auctions/ChooseItemsToAuction";
import SetBiddingPreferencesSection from "@/components/auctions/SetBiddingPreferences";
import LiveAuctionListItemSection from "@/components/auctions/LiveAuctionListItem";
import { useRouter } from "next/navigation";
import SelectCopiesAmountSection from "@/components/auctions/SelectCopiesAmount";
import OwnerShipSection from "@/components/auctions/Ownership";
import GroupAuctionItemsSection from "@/components/ui/GroupAuctionItems";

import { ToastContainer, toast } from "react-toastify";
interface ChooseItemsToAuctionMethods {
  saveSelectedAssets: () => void;
}

interface SetBiddingPreferenceSectionRefMethods {
  validateWallets: () => boolean;
  validateStaringBid: () => boolean;
  validateMinWinningBid: () => boolean;
  validateFee: () => boolean;
}

const CreateAuctionPage = () => {
  const router = useRouter();

  const videoContent = useSelector<RootState>(
    (state) => state.auction.videoContent
  ) as string;

  const chooseItemsToAuctionRef = useRef<ChooseItemsToAuctionMethods>(null);
  const setBiddingPreferenceSectionRef =
    useRef<SetBiddingPreferenceSectionRefMethods>(null);

  const subContent = useSelector<RootState, string[]>(
    (state) => state.auction.subContent
  );
  const [currentSection, setCurrentSection] = useState(0);
  // const [progress, setProgress] = useState(10);

  const getSections = () => {
    const baseSections = [
      <VideoTypeSection key="VideoTypeSection" />,
      <VideoContentSection key="VideoContentSection" />,
    ];

    if (videoContent === "Sports") {
      baseSections.push(<ChooseSportsSection key="ChooseSportsSection" />);
    } else if (videoContent === "Culinary Arts") {
      baseSections.push(
        <CulinaryArtStyleSection key="CulinaryArtStyleSection" />
      );
    } else if (videoContent === "Live") {
      baseSections.push(<LiveCreationSection key="LiveCreationSection" />);
    } else {
      baseSections.push(<ChooseItemsSection key="ChooseItemsSection" />);
    }

    baseSections.push(
      <ChooseItemsToAuctionSection
        key="ChooseItemsToAuctionSection"
        ref={chooseItemsToAuctionRef}
      />
    );

    baseSections.push(
      <GroupAuctionItemsSection key="GroupAuctionItemsSection" />
    );

    baseSections.push(
      <SetBiddingPreferencesSection
        key="SetBiddingPreferencesSection"
        ref={setBiddingPreferenceSectionRef}
      />
    );

    baseSections.push(
      <LiveAuctionListItemSection key="LiveAuctionListItemSection" />
    );

    // baseSections.push(
    //   <SelectCopiesAmountSection key="SelectCopiesAmountSection" />
    // );

    // baseSections.push(<OwnerShipSection key="OwnerShipSection" />);

    return baseSections;
  };

  const sections = getSections();

  const progress = Math.round(((currentSection + 1) / sections.length) * 100);

  const handleClickPreviousBtn = () => {
    if (currentSection > 0) {
      setCurrentSection((prev) => prev - 1);
    }
  };

  const handleClickNextBtn = () => {
    if (currentSection < sections.length - 1) {
      let canProceed = true;

      if (sections[currentSection].type === ChooseItemsToAuctionSection) {
        if (chooseItemsToAuctionRef.current) {
          chooseItemsToAuctionRef.current.saveSelectedAssets();
        }
      }

      if (sections[currentSection].type === SetBiddingPreferencesSection) {
        if (setBiddingPreferenceSectionRef.current) {
          const walletValid =
            setBiddingPreferenceSectionRef.current.validateWallets();
          const startingBidValid =
            setBiddingPreferenceSectionRef.current.validateStaringBid();
          const minWinningBidValid =
            setBiddingPreferenceSectionRef.current.validateMinWinningBid();

          const feeValid = setBiddingPreferenceSectionRef.current.validateFee();

          if (!startingBidValid) {
            toast.error("The Staring Bid is invalid");
            canProceed = false;
          }
          if (!minWinningBidValid) {
            toast.error("The Minimum Winning Bid is invalid");
            canProceed = false;
          }
          if (!feeValid) {
            toast.error("The Fee is invalid");
            canProceed = false;
          }

          if (!walletValid) {
            toast.error("The Wallets is invalid");
            canProceed = false;
          }
        } else {
          canProceed = false;
        }
      }

      if (true) {
        setCurrentSection((prev) => prev + 1);
      }
    } else {
      router.push("/auction/creator");
    }
  };

  return (
    <div className="container pt-9 sm:pt-11 mx-auto z-30 relative">
      <ToastContainer
        autoClose={3000}
        closeOnClick
        hideProgressBar={true}
        draggable
      />
      <div className="max-w-[1140px] mx-auto px-4 lg:px-0">
        {/* ProgressBar and Video Content Category Part */}
        <ProgressBar progress={progress} />
        {currentSection !== 0 && (
          <VideoContentCategory
            mtitle={videoContent}
            initialSubtitle={subContent}
          />
        )}
        {/* Main Part */}

        <div className="my-10">{sections[currentSection]}</div>

        {/* Previous and Next Button */}
        <div className="w-full flex justify-end md:pr-[174px] xl:pr-0">
          <div className="flex justify-center lg:justify-end items-end gap-6 my-[40px] sm:my-[45px]">
            {currentSection > 0 && (
              <div
                className="flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] w-[100px] sm:w-[182px] h-[36px] sm:h-[56px] rounded-full"
                onClick={handleClickPreviousBtn}
              >
                <button className="previous-button">
                  <Image
                    src="/creator/prev-arrow.svg"
                    alt="Previous Icon"
                    width={24}
                    height={24}
                    className="w-5 sm:w-6"
                  />
                  <span className="gradient-text">Previous</span>{" "}
                </button>
              </div>
            )}
            {currentSection < sections.length - 1 ? (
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
            ) : (
              <button
                className="next-button"
                onClick={() => router.push("/auction/creator")}
              >
                Finish
                <Image
                  src="/creator/next-arrow.svg"
                  alt="Previous Icon"
                  width={24}
                  height={24}
                  className="w-5 sm:w-6"
                />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAuctionPage;
