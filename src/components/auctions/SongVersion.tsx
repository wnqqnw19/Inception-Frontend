"use client";
import { useState } from "react";
import PreviousNextBtn from "../ui/PreviousNextBtn";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import SingleSelectRadioButton from "../ui/radio/SingleSelectRadioButton";
import { setSongVersion } from "@/redux/slices/auctionSlice";

interface SongVersionProps {
  handleNextBtn: () => void;
  handlePrevBtn: () => void;
}

const versionOptions = [
  "The last version of the song played during the Inception Auction",
  "The last version of the song played during the Inception Auction, but finalized offline after the Inception Auction",
  "Any version of the song played during the Inception Auction",
];

const SongVersion: React.FC<SongVersionProps> = ({
  handleNextBtn,
  handlePrevBtn,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const song_version = useSelector(
    (state: RootState) => state.auction.selectedSongVersion
  );
  const [selectedVersionIndex, setSelectedVersionIndex] = useState<
    number | null
  >(song_version);

  const handleSelectedVersion = (option: string) => {
    const index = versionOptions.indexOf(option);
    setSelectedVersionIndex(index !== -1 ? index : null);
  };

  const handleClickPreviousBtn = () => {
    handlePrevBtn();
  };

  const handleClickNextBtn = async () => {
    if (selectedVersionIndex !== null) {
      dispatch(setSongVersion(selectedVersionIndex));
    }
    handleNextBtn();
  };

  return (
    <>
      <div className="flex flex-col justify-center items-center gap-6 md:gap-10">
        <p className="text-page-title text-center mb-4 md:mb-6">
          Choose a Song Version
        </p>

        <div className="flex flex-col w-full md:w-[808px] h-auto border border-[#01010133] rounded-xl sm:rounded-2xl px-3 sm:px-8 py-8 gap-3">
          <div className="flex flex-col gap-3">
            <SingleSelectRadioButton
              options={versionOptions}
              selectedOption={
                selectedVersionIndex !== null
                  ? versionOptions[selectedVersionIndex]
                  : null
              }
              onChange={handleSelectedVersion}
            />
          </div>
        </div>
      </div>

      <PreviousNextBtn
        handleClickPreviousBtn={handleClickPreviousBtn}
        handleClickNextBtn={handleClickNextBtn}
      />
    </>
  );
};

export default SongVersion;
