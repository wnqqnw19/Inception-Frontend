"use client";

import { useState } from "react";

const genres1 = [
  "Pop",
  "Rock",
  "Jazz",
  "Blues",
  "Country",
  "Hip-Hop",
  "Rap",
  "R&B (Rhythm and Blues)",
  "Metal",
  "Alternative",
  "Indie",
  "Gospel",
  "Bluegrass",
  "Swing",
  "Techno",
  "House",
  "K-Pop",
  "J-Pop",
  "Bollywood",
  "Classical Crossover",
  "Experimental",
  "Grunge",
  "Hard Rock",
  "Jazz Fusion",
];
const PopUpModal = () => {
  const [pageNubmer, setPageNumber] = useState(1);
  const [selectedMusic1, setSelectedMusic1] = useState("");

  const handleDoneClick = () => {
    console.log(selectedMusic1);
    const pageN = pageNubmer + 1;
    setPageNumber(pageN);
  };
  const handleCheck1 = (str: string) => {
    setSelectedMusic1(str);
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
        {pageNubmer == 1 && (
          <div className="mt-10">
            <div className="grid grid-cols-3 gap-3">
              {genres1.map((item, index) => (
                <div
                  className="flex flex-row gap-[10px]"
                  key={Date.now() * index}
                >
                  <input
                    type="radio"
                    key={index}
                    className="w-[21px]"
                    onChange={() => handleCheck1(item)}
                  />
                  <span className="text-base font-normal leading-[22px]">
                    {item}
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
