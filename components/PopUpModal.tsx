"use client";

import { useState } from "react";
import SearchBar from "./SearchBar";
import Image from "next/image";
import ModalCancelIcon from "@/app/assets/modal-cancel.svg";

import musicGenres from "@/data/musicGenres";
import WritingStyleGenres from "@/data/writingStyleGenres";
import VisualArtCraftsGenres from "@/data/visualArtCraftsGenres";
import PaintDrawGenres from "@/data/paintDrawGenres";
import PatentableGenres from "@/data/patentableGenres";

import router from "next/navigation";
// import { useRouter } from "next/router";

type onCloseProps = {
  onClose: () => void;
};

const PopUpModal = ({ onClose }: onCloseProps) => {
  // const router = useRouter();
  const [pageNubmer, setPageNumber] = useState(1);
  const [selectedMusic1, setSelectedMusic1] = useState("");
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
    useState<
      { category: React.ReactNode; description: string; hashtags: string[] }[]
    >(PatentableGenres);

  const handleDoneClick = () => {
    const pageN = pageNubmer + 1;
    setPageNumber(pageN);
    // setPageNumber((prevPage) => prevPage + 1);
    if (pageN == 6) {
      onClose();
      // router.push("/auction/culinary-art");
    }
  };

  // const handleCheck1 = (str: string) => {
  //   setSelectedMusic1(str);
  // };

  const handleSearchResults = (
    results: { genre: React.ReactNode; hashtag: string }[]
  ) => {
    const resultChanged =
      results.length !== filteredGenres.length ||
      results.some(
        (result, index) => result.genre !== filteredGenres[index]?.genre
      );

    if (resultChanged) {
      setFilteredGenres(results);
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

        <SearchBar data={musicGenres} onSearchResults={handleSearchResults} />

        <div className="mt-10">
          {pageNubmer == 1 && (
            <div className="grid grid-cols-3 gap-3">
              {filteredGenres.map((item, index) => (
                <div
                  className="flex flex-row gap-[10px] items-center"
                  key={index}
                >
                  <input
                    type="radio"
                    key={index}
                    className="w-[21px]"
                    // onChange={() => handleCheck1(item.genre)}
                  />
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
                >
                  <input
                    type="radio"
                    key={index}
                    className="w-[21px]"
                    // onChange={() => handleCheck1(item.genre)}
                  />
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
                >
                  <input
                    type="radio"
                    key={index}
                    className="w-[21px]"
                    // onChange={() => handleCheck1(item.genre)}
                  />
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
                >
                  <input
                    type="radio"
                    key={index}
                    className="w-[21px]"
                    // onChange={() => handleCheck1(item.genre)}
                  />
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
                >
                  <input
                    type="radio"
                    key={index}
                    className="w-[21px] mt-[6px]"
                    // onChange={() => handleCheck1(item.genre)}
                  />
                  <span className="text-base font-normal leading-[22px]">
                    {item.description}{" "}
                    {item.hashtags && (
                      <a
                        href="#"
                        className="text-base font-normal leading-[22px] text-[#F26423]"
                      >
                        {item.hashtags}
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
