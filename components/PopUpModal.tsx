"use client";

import { useEffect, useState } from "react";
import SearchBar from "./SearchBar";
import Image from "next/image";
import ModalCancelIcon from "@/app/assets/modal-cancel.svg";
import CheckMarkIcon from "@/app/assets/check-mark.svg";
import musicGenres from "@/data/musicGenres";
import WritingStyleGenres from "@/data/writingStyleGenres";
import VisualArtCraftsGenres from "@/data/visualArtCraftsGenres";
import PaintDrawGenres from "@/data/paintDrawGenres";
import PatentableGenres from "@/data/patentableGenres";

import { useRouter } from "next/navigation";

type onCloseProps = {
  onClose: () => void;
};

const PopUpModal = ({ onClose }: onCloseProps) => {
  const router = useRouter();
  // const [searchData, setSearchData] = useState(musicGenres);
  const [pageNubmer, setPageNumber] = useState(1);
  const [selectedMusic1, setSelectedMusic1] = useState("");
  const [selectedRadioIndex, SetSelectedRadioIndex] = useState<number | null>(
    null
  );

  const [filteredGenres, setFilteredGenres] =
    useState<{ genre: React.ReactNode; hashtag: string }[]>(musicGenres);
  const [filterWSGenres, SetFilterGenres] =
    useState<{ genre: React.ReactNode; hashtag: string }[]>(WritingStyleGenres);
  const [filterVisualACGenres, SetFilterVisualACGenres] = useState<
    { genre: React.ReactNode; hashtag: string }[]
  >(VisualArtCraftsGenres);
  const [filterPaintDrawGenres, SetFilterPaintDrawGenres] =
    useState<{ genre: React.ReactNode; hashtag: string }[]>(PaintDrawGenres);
  const [filterPatentableGenres, setFilterPatentableGenres] =
    useState<{ genre: React.ReactNode; hashtag: string }[]>(PatentableGenres);

  const handleRadioSelect = (index: number) => {
    SetSelectedRadioIndex(index);
  };

  const handleDoneClick = () => {
    const pageN = pageNubmer + 1;
    setPageNumber(pageN);
    if (pageN == 6) {
      onClose();
      router.push("/auction/culinary-art");
    }
  };
  // const handleCheck1 = (str: string) => {
  //   setSelectedMusic1(str);
  // };
  const handleSearchResults = (
    results: { genre: React.ReactNode; hashtag: string }[]
  ) => {
    switch (pageNubmer) {
      case 1:
        setFilteredGenres(results);
        break;
      case 2:
        SetFilterGenres(results);
        break;
      case 3:
        SetFilterVisualACGenres(results);
        break;

      case 4:
        SetFilterPaintDrawGenres(results);
        break;

      case 5:
        setFilterPatentableGenres(results);
        break;
    }
  };

  return (
    <div className="w-full h-full flex justify-center items-center">
      <div className="w-[746px] px-10 py-10 bg-white rounded-2xl border-[1px]">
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
          <p className="text-base leading-[22px] font-normal">
            Add Up to {pageNubmer}
          </p>
        </div>

        {pageNubmer == 1 && (
          <SearchBar data={musicGenres} onSearchResults={handleSearchResults} />
        )}
        {pageNubmer == 2 && (
          <SearchBar
            data={WritingStyleGenres}
            onSearchResults={handleSearchResults}
          />
        )}
        {pageNubmer == 3 && (
          <SearchBar
            data={VisualArtCraftsGenres}
            onSearchResults={handleSearchResults}
          />
        )}
        {pageNubmer == 4 && (
          <SearchBar
            data={PaintDrawGenres}
            onSearchResults={handleSearchResults}
          />
        )}
        {pageNubmer == 5 && (
          <SearchBar
            data={PatentableGenres}
            onSearchResults={handleSearchResults}
          />
        )}

        <div className="mt-10">
          {pageNubmer == 1 && (
            <div className="grid grid-cols-3 gap-3">
              {filteredGenres.map((item, index) => (
                <div
                  className="flex flex-row gap-[10px] items-center"
                  key={index}
                  onClick={() => handleRadioSelect(index)}
                >
                  {selectedRadioIndex === index ? (
                    <Image
                      src={CheckMarkIcon}
                      alt="Check Mark Icon"
                      width={24}
                      height={24}
                    />
                  ) : (
                    <div className="w-[24px] h-[24px] border-2 border-[#00000050] rounded-full flex items-center justify-center"></div>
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
          )}

          {pageNubmer == 2 && (
            <div className="grid grid-cols-3 gap-3">
              {filterWSGenres.map((item, index) => (
                <div
                  className="flex flex-row gap-[10px] items-center"
                  key={index}
                  onClick={() => handleRadioSelect(index)}
                >
                  {selectedRadioIndex === index ? (
                    <Image
                      src={CheckMarkIcon}
                      alt="Check Mark Icon"
                      width={24}
                      height={24}
                    />
                  ) : (
                    <div className="w-[24px] h-[24px] border-2 border-[#00000050] rounded-full flex items-center justify-center"></div>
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
          )}

          {pageNubmer == 3 && (
            <div className="grid grid-cols-3 gap-3">
              {filterVisualACGenres.map((item, index) => (
                <div
                  className="flex flex-row gap-[10px] items-center"
                  key={index}
                  onClick={() => handleRadioSelect(index)}
                >
                  {selectedRadioIndex === index ? (
                    <Image
                      src={CheckMarkIcon}
                      alt="Check Mark Icon"
                      width={24}
                      height={24}
                    />
                  ) : (
                    <div className="w-[24px] h-[24px] border-2 border-[#00000050] rounded-full flex items-center justify-center"></div>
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
          )}

          {pageNubmer == 4 && (
            <div className="grid grid-cols-3 gap-3">
              {filterPaintDrawGenres.map((item, index) => (
                <div
                  className="flex flex-row gap-[10px] items-center"
                  key={index}
                  onClick={() => handleRadioSelect(index)}
                >
                  {selectedRadioIndex === index ? (
                    <Image
                      src={CheckMarkIcon}
                      alt="Check Mark Icon"
                      width={24}
                      height={24}
                    />
                  ) : (
                    <div className="w-[24px] h-[24px] border-2 border-[#00000050] rounded-full flex items-center justify-center"></div>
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
          )}

          {pageNubmer == 5 && (
            <div className="grid grid-cols-1 gap-3">
              {filterPatentableGenres.map((item, index) => (
                <div
                  className="flex flex-row gap-[10px] items-start"
                  key={index}
                  onClick={() => handleRadioSelect(index)}
                >
                  {selectedRadioIndex === index ? (
                    <Image
                      src={CheckMarkIcon}
                      alt="Check Mark Icon"
                      width={24}
                      height={24}
                    />
                  ) : (
                    <div className="w-[24px] h-[24px] border-2 border-[#00000050] rounded-full flex items-center justify-center"></div>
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
          )}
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
