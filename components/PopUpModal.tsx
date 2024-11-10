"use client";

import { useState } from "react";
import SearchBar from "./SearchBar";

const musicGenres = [
  { genre: "Pop", hashtag: "#Pop" },
  { genre: "Metal", hashtag: "" },
  { genre: "K-Pop", hashtag: "" },
  { genre: "Rock", hashtag: "#Rock" },
  { genre: "Alternative", hashtag: "" },
  { genre: "J-Pop", hashtag: "" },
  { genre: "Jazz", hashtag: "#Jazz" },
  { genre: "Indie", hashtag: "" },
  { genre: "Bollywood", hashtag: "" },
  { genre: "Blues", hashtag: "#Blues" },
  { genre: "Gospel", hashtag: "" },
  { genre: "Classical Crossover", hashtag: "" },
  { genre: "Country", hashtag: "#Country" },
  { genre: "Bluegrass", hashtag: "" },
  { genre: "Experimental", hashtag: "" },
  { genre: "Hip-Hop", hashtag: "" },
  { genre: "Swing", hashtag: "" },
  { genre: "Grunge", hashtag: "" },
  { genre: "Rap", hashtag: "" },
  { genre: "Techno", hashtag: "" },
  { genre: "Hard Rock", hashtag: "" },
  { genre: "R&B (Rhythm and Blues)", hashtag: "" },
  { genre: "House", hashtag: "" },
  { genre: "Jazz Fusion", hashtag: "" },
];

const PopUpModal = () => {
  const [pageNubmer, setPageNumber] = useState(1);
  const [selectedMusic1, setSelectedMusic1] = useState("");
  const [filteredGenres, setFilteredGenres] =
    useState<{ genre: React.ReactNode; hashtag: string }[]>(musicGenres);

  const handleDoneClick = () => {
    // const pageN = pageNubmer + 1;
    // setPageNumber(pageN);

    setPageNumber((prevPage) => prevPage + 1);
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
        <div className="flex flex-col justify-center items-center gap-1 mt-2">
          <p className="text-2xl font-bold leading-[38px]">Choose Your Music</p>
          <p className="text-base leading-[22px] font-normal">
            Add Up to {pageNubmer}
          </p>
        </div>

        <SearchBar data={musicGenres} onSearchResults={handleSearchResults} />

        {pageNubmer == 1 && (
          <div className="mt-10">
            <div className="grid grid-cols-3 gap-3">
              {filteredGenres.map((item, index) => (
                <div className="flex flex-row gap-[10px]" key={index}>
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
          </div>
        )}
        {pageNubmer == 2 && <div>page2</div>}
        {pageNubmer == 3 && <div>page3</div>}
        {pageNubmer == 4 && <div>page4</div>}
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
