"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import ModalCancelIcon from "@/app/assets/images/creator/modal-cancel.svg";
import CheckMarkIcon from "@/app/assets/images/creator/check-mark.svg";
import music_items from "@/data/music-items";
import writing_style_items from "@/data/writing-style-items";
import visual_art_craft_items from "@/data/visual-art-craft-items";
import paint_draw_items from "@/data/paint-draw-items";
import patentable_items from "@/data/patentable-items";
import SearchBar, { SearchBarRef } from "../SearchBar";

type onCloseProps = {
  onClose: () => void;
};

const genreData = [
  { data: music_items, columns: 3 },
  { data: writing_style_items, columns: 3 },
  { data: visual_art_craft_items, columns: 3 },
  { data: paint_draw_items, columns: 3 },
  { data: patentable_items, columns: 1 },
];
interface SelectedRadioIndex {
  [pageNumber: number]: number[];
}
const PopUpModal = ({ onClose }: onCloseProps) => {
  const router = useRouter();
  const [pageNumber, setPageNumber] = useState(1);
  const searchBarRef = useRef<SearchBarRef>(null);
  const [filteredGenres, setFilteredGenres] =
    useState<{ genre: React.ReactNode; hashtag: string }[]>(music_items);

  const [selectedRadioIndex, setSelectedRadioIndex] =
    useState<SelectedRadioIndex>({});

  const handleRadioSelect = (pageNumber: number, index: number) => {
    setSelectedRadioIndex((prev) => {
      const selectedIndices = prev[pageNumber] || [];

      const updatedSelections =
        pageNumber === 5
          ? [index]
          : selectedIndices.includes(index)
          ? selectedIndices.filter((i) => i !== index)
          : selectedIndices.length < 3
          ? [...selectedIndices, index]
          : selectedIndices;

      return {
        ...prev,
        [pageNumber]: updatedSelections,
      };
    });
  };

  const handleDoneClick = () => {
    if ((selectedRadioIndex[pageNumber]?.length || 0) > 0) {
      if (pageNumber < genreData.length) {
        setPageNumber(pageNumber + 1);
        setFilteredGenres(
          genreData[pageNumber].data.map((item) => ({
            genre: item.genre as React.ReactNode,
            hashtag: item.hashtag,
          }))
        );
        searchBarRef.current?.resetSearchTerm();
      } else {
        onClose();
        router.push("/auction/create/culinary-art");
      }
    } else {
      alert("Please choose at least one option.");
    }
  };

  const handleSearchResults = (
    results: { genre: React.ReactNode; hashtag: string }[]
  ) => {
    setFilteredGenres(results);
  };

  const currentGenres = genreData[pageNumber - 1];
  const columns = currentGenres.columns;

  return (
    <div className="w-full h-full flex justify-center items-center">
      <div className="w-full md:w-[746px] px-10 py-10 bg-white rounded-2xl border-[1px] relative">
        <button
          className="absolute top-6 right-6 text-gray-600 hover:text-gray-800"
          onClick={onClose}
        >
          <Image
            src={ModalCancelIcon}
            alt="Cancel Modal"
            width={20}
            height={20}
          />
        </button>
        <div className="flex flex-col justify-center items-center gap-1 mt-2">
          <p className="text-2xl font-bold leading-[38px]">Choose Your Music</p>
          {pageNumber == 5 ? (
            <p className="text-base leading-[22px] font-normal">
              Select Any One
            </p>
          ) : (
            <p className="text-base leading-[22px] font-normal">Add Up to 3</p>
          )}
        </div>

        <SearchBar
          ref={searchBarRef}
          data={currentGenres.data}
          onSearchResults={handleSearchResults}
        />
        <div
          className={`mt-10 grid gap-4 ${
            columns === 1
              ? "grid-cols-1"
              : `grid-cols-1 md:grid-cols-${columns}`
          }`}
        >
          {filteredGenres.map((item, index) => (
            <div
              className="flex flex-row gap-[10px] items-center"
              key={index}
              onClick={() => handleRadioSelect(pageNumber, index)}
            >
              {selectedRadioIndex[pageNumber]?.includes(index) ? (
                <Image
                  src={CheckMarkIcon}
                  alt="Check Mark Icon"
                  width={24}
                  height={24}
                  className="min-w-6"
                />
              ) : (
                <div className="min-w-6 h-6 border-2 border-[#00000050] rounded-full flex items-center justify-center"></div>
              )}
              <span className="text-base font-normal leading-[22px]">
                {item.genre}{" "}
                {item.hashtag && (
                  <a
                    href="#"
                    className="text-base font-normal leading-[22px] text-[#F26423]"
                  >
                    {item.hashtag}
                  </a>
                )}
              </span>
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-12">
          <button
            onClick={handleDoneClick}
            className="w-[89px] h-[39px] bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] cursor-pointer rounded-full px-6 py-[9px]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default PopUpModal;
