"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import music_items from "@/data/music-items";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { setSubContent } from "@/redux/slices/auctionSlice";
import writing_style_items from "@/data/writing-style-items";
import visual_art_craft_items from "@/data/visual-art-craft-items";
import paint_draw_items from "@/data/paint-draw-items";
import patentable_items from "@/data/patentable-items";
import SearchBar, { SearchBarRef } from "@/components/ui/SearchBar";
import RadioButtonWithHashtag from "@/components/ui/radio/RadioButtonWithHashtag";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import performance_arts from "@/data/performance-arts";
import PreviousNextBtn from "../ui/PreviousNextBtn";
import dance_items from "@/data/dance-items";
import art_items from "@/data/art-items";

const genreData = [
  { data: music_items, columns: 2 },
  { data: patentable_items, columns: 1 },
];

type ItemDataProps = {
  genre: string;
  hashtag: string;
};

interface ChooseItemsSectionProps {
  handleNextBtn: () => void;
  handlePrevBtn: () => void;
}

const ChooseItemsSection: React.FC<ChooseItemsSectionProps> = ({
  handleNextBtn,
  handlePrevBtn,
}) => {
  const videoContent = useSelector<RootState, string>(
    (state) => state.auction.videoContent
  );
  const [ItemData, setItemData] = useState<ItemDataProps[]>([]);
  const [filteredGenres, setFilteredGenres] = useState<ItemDataProps[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!videoContent) return;
    switch (videoContent) {
      case "Music":
        setItemData(music_items);
        break;
      case "Art":
        setItemData(art_items);
        break;
      case "Writing (Screenplay, book, short story, movie, play)":
        setItemData(writing_style_items);
        break;
      case "Visual Arts/Crafts":
        setItemData(visual_art_craft_items);
        break;
      case "Painting":
        setItemData(paint_draw_items);
        break;
      case "Dance":
        setItemData(dance_items);
        break;
      case "Performance Arts":
        setItemData(performance_arts);
        break;
      case "Inventing (Patentable)":
        setItemData(patentable_items);
        break;
      default:
        console.warn("Unknown video content:", videoContent);
    }
    setLoading(false);
  }, [videoContent]);

  useEffect(() => {
    setFilteredGenres(ItemData);
  }, [ItemData, filteredGenres]);

  const subContent = useSelector<RootState, any[]>(
    (state) => state.auction.subContent
  );
  const dispatch = useDispatch<AppDispatch>();

  const searchBarRef = useRef<SearchBarRef>(null);

  const currentGenres = genreData[0];
  const columns = currentGenres.columns;

  const handleSearchResults = (results: ItemDataProps[]) => {
    setFilteredGenres(results);
  };

  const handleRadioSelect = (itemName: string) => {
    const originalSubContent = [...subContent];

    if (subContent.includes("Painting") && itemName !== "Painting") {
      toast.error("You cannot select other items once 'Painting' is selected.");
      return;
    }

    const itemIndexNumber = originalSubContent.indexOf(itemName);
    if (itemIndexNumber !== -1) {
      originalSubContent.splice(itemIndexNumber, 1);
    } else {
      if (originalSubContent.length >= 3) {
        toast.error("You can select up to 3 items only.");
        return;
      }
      originalSubContent.unshift(itemName);
    }

    dispatch(setSubContent([...originalSubContent]));
  };

  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  const handleClickPreviousBtn = () => {
    handlePrevBtn();
  };

  const handleClickNextBtn = () => {
    handleNextBtn();
  };

  return (
    <>
      <div className="flex flex-col w-full sm:w-[400px] md:w-[610px] lg:w-[808px] mx-auto">
        <ToastContainer
          autoClose={5000}
          closeOnClick
          hideProgressBar={true}
          draggable
        />
        <div className="flex flex-col text-center mb-6 md:mb-10 gap-2">
          <p className="text-36  text-black">Choose Your {videoContent}</p>
          <p className="text-16">Add Up to 3</p>
        </div>
        <div className="border rounded-xl sm:rounded-2xl px-4 sm:px-8 pb-6 sm:pb-8 border-[#cbd0d7] mb-4">
          <div>
            <SearchBar
              ref={searchBarRef}
              data={currentGenres.data}
              onSearchResults={handleSearchResults}
            />

            {videoContent.includes("Inventing (Patentable)") ? (
              <div className="mt-10 grid gap-4 grid-cols-1">
                {filteredGenres.map((item, index) => (
                  <RadioButtonWithHashtag
                    label={item.genre}
                    hashtag={item.hashtag}
                    onClick={() => handleRadioSelect(item.genre)}
                    isSelected={
                      subContent.some((e) => e === item.genre) ? true : false
                    }
                    key={index}
                  />
                ))}
              </div>
            ) : (
              <div
                className={`mt-10 grid gap-4 ${
                  columns === 1 ? "grid-cols-2" : `grid-cols-1 md:grid-cols-2`
                }`}
              >
                {filteredGenres.map((item, index) => (
                  <RadioButtonWithHashtag
                    label={item.genre}
                    hashtag={item.hashtag}
                    onClick={() => handleRadioSelect(item.genre)}
                    isSelected={
                      subContent.some((e) => e === item.genre) ? true : false
                    }
                    key={index}
                  />
                ))}
              </div>
            )}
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

export default ChooseItemsSection;
