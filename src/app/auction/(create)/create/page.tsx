"use client";

import Image from "next/image";
import VideoTypeSection from "@/components/auctions/VideoType";
import ProgressBar from "@/components/ProgressBar";
import VideoContentCategory from "@/components/ui/VideoContentCategory";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";
import ChooseItemsSection from "@/components/auctions/ChooseItems";
import VideoContentSection from "@/components/auctions/VideoContent";
import { useMemo, useState } from "react";
import CulinaryArtStyleSection from "@/components/auctions/CulinaryArtStyle";
import ChooseSportsSection from "@/components/auctions/ChooseSports";
import LiveCreationSection from "@/components/auctions/LiveCreation";
import ChooseItemsToAuctionSection from "@/components/auctions/ChooseItemsToAuction";
import SetBiddingPreferencesSection from "@/components/auctions/SetBiddingPreferences";
import LiveAuctionListItemSection from "@/components/auctions/LiveAuctionListItem";
import GroupAuctionItemsSection from "@/components/ui/GroupAuctionItems";

import { ToastContainer, toast } from "react-toastify";
import React from "react";
import ScheduleAuctionSection from "@/components/auctions/ScheduleAuction";
import SocialMediaSection from "@/components/auctions/SocailMedia";

const CreateAuctionPage = () => {
  const videoContent = useSelector<RootState>(
    (state) => state.auction.videoContent
  ) as string;

  const subContent = useSelector<RootState, string[]>(
    (state) => state.auction.subContent
  );
  const [currentSection, setCurrentSection] = useState<number>(0);

  const handleClickNextBtn = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection((prev) => prev + 1);
    }
  };
  const handleClickPrevBtn = () => {
    if (currentSection > 0) {
      setCurrentSection((prev) => prev - 1);
    }
  };
  const sections = useMemo(() => {
    const sections = [
      <VideoTypeSection key="VideoTypeSection" />,
      <ScheduleAuctionSection
        key="LiveAuctionListItemSection"
        handleNextBtn={handleClickNextBtn}
        handlePrevBtn={handleClickPrevBtn}
      />,
      <SocialMediaSection
        key="LiveAuctionListItemSection"
        handleNextBtn={handleClickNextBtn}
        handlePrevBtn={handleClickPrevBtn}
      />,
      <VideoContentSection
        key="VideoContentSection"
        handleNextBtn={handleClickNextBtn}
        handlePrevBtn={handleClickPrevBtn}
      />,
    ];

    switch (videoContent) {
      case "Sports":
        sections.push(
          <ChooseSportsSection
            key="ChooseSportsSection"
            handleNextBtn={handleClickNextBtn}
            handlePrevBtn={handleClickPrevBtn}
          />
        );
        break;
      case "Culinary Arts":
        sections.push(
          <CulinaryArtStyleSection
            key="CulinaryArtStyleSection"
            handleNextBtn={handleClickNextBtn}
            handlePrevBtn={handleClickPrevBtn}
          />
        );
        break;
      default:
        sections.push(
          <ChooseItemsSection
            key="ChooseItemsSection"
            handleNextBtn={handleClickNextBtn}
            handlePrevBtn={handleClickPrevBtn}
          />
        );
    }

    if (
      ["Art", "Inventing (Patentable)", "Trademarkable"].includes(videoContent)
    ) {
      sections.push(
        <LiveCreationSection
          key="LiveCreationSection"
          handleNextBtn={handleClickNextBtn}
          handlePrevBtn={handleClickPrevBtn}
        />
      );
    }

    sections.push(
      <ChooseItemsToAuctionSection
        key="ChooseItemsToAuctionSection"
        handleNextBtn={handleClickNextBtn}
        handlePrevBtn={handleClickPrevBtn}
      />,
      <GroupAuctionItemsSection
        key="GroupAuctionItemsSection"
        handleNextBtn={handleClickNextBtn}
        handlePrevBtn={handleClickPrevBtn}
      />,
      <SetBiddingPreferencesSection
        key="SetBiddingPreferencesSection"
        handleNextBtn={handleClickNextBtn}
        handlePrevBtn={handleClickPrevBtn}
      />,
      <ScheduleAuctionSection
        key="LiveAuctionListItemSection"
        handleNextBtn={handleClickNextBtn}
        handlePrevBtn={handleClickPrevBtn}
      />,
      <SocialMediaSection
        key="LiveAuctionListItemSection"
        handleNextBtn={handleClickNextBtn}
        handlePrevBtn={handleClickPrevBtn}
      />,
      <LiveAuctionListItemSection
        key="LiveAuctionListItemSection"
        handleNextBtn={handleClickNextBtn}
        handlePrevBtn={handleClickPrevBtn}
      />
    );

    return sections;
  }, [videoContent]);

  const progress = Math.round(((currentSection + 1) / sections.length) * 100);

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

        {currentSection <
          sections.findIndex(
            (section) => section.key === "SetBiddingPreferencesSection"
          ) && (
          <>
            <ProgressBar progress={progress} />

            {currentSection !== 0 && (
              <VideoContentCategory
                mtitle={videoContent}
                initialSubtitle={subContent}
              />
            )}
          </>
        )}
        {/* Main Part */}

        <div className="my-10">
          {React.cloneElement(sections[currentSection], {
            setCurrentSection, // Pass it as a prop
          })}
        </div>

        {/* Previous and Next Button */}
        {currentSection === 0 && (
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
        )}
      </div>
    </div>
  );
};

export default CreateAuctionPage;
