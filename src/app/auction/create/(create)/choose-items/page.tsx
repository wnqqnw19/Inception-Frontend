    "use client";

    import React, { useRef, useState } from "react";
    import PreNextBtn from "@/components/PrevNextBtn";
    import SearchBar, { SearchBarRef } from "@/components/SearchBar";
    import music_items from "@/data/music-items";
    import RadioButtonWithHashtag from "@/components/ui/RadioButtonWithHashtag";
    import { useDispatch, useSelector } from "react-redux";
    import { AppDispatch, RootState } from "@/redux/store";
    import { setSubContent } from "@/redux/slices/auctionSlice";

    const genreData = [{ data: music_items, columns: 2 }];

    const ChooseItems = () => {
    const subContent = useSelector<RootState, any[]>(
        (state) => state.auction.subContent
    );
    const dispatch = useDispatch<AppDispatch>();

    const searchBarRef = useRef<SearchBarRef>(null);

    const [filteredGenres, setFilteredGenres] =
        useState<Record<string, string>[]>(music_items);

    const currentGenres = genreData[0];
    const columns = currentGenres.columns;

    const handleSearchResults = (
        results: Record<string, string>[]
    ) => {
        setFilteredGenres(results);
    };

    const handleRadioSelect = (itemName: string) => {
        const originalSubContent = [...subContent];

        const itemIndexNumber = originalSubContent.indexOf(itemName);
        if (itemIndexNumber !== -1) {
        originalSubContent.splice(itemIndexNumber, 1);
        } else {
        if (originalSubContent.length >= 3) {
            originalSubContent.pop();
        }
        originalSubContent.unshift(itemName);
        }

        dispatch(setSubContent([...originalSubContent]));
    };

    return (
        <div className="container pt-6 sm:pt-9 md:pt-11 mx-auto z-30 relative">
        <div className="max-w-full md:max-w-[1140px] mx-auto px-4 lg:px-0">
            <div className="flex flex-col justify-center items-center mt-6 md:mt-[35px] lg:mt-[50px] gap-6 md:gap-10">
            <div className="flex flex-col w-full sm:w-[400px] md:w-[610px] lg:w-[808px] mx-auto">
                <p className="text-lg sm:text-[21px] md:text-[32px] leading-6 sm:leading-[26px] md:leading-[42px] font-medium md:font-bold mb-6 md:mb-10 text-black text-center">
                Choose Your Music (Select Any One)
                </p>
                <div className="border rounded-xl sm:rounded-2xl px-4 sm:px-8 pb-6 sm:pb-8 border-[#cbd0d7] mb-4">
                <div>
                    <SearchBar
                    ref={searchBarRef}
                    data={currentGenres.data}
                    onSearchResults={handleSearchResults}
                    />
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
                </div>
                </div>

                <div className="flex justify-end w-full">
                <PreNextBtn
                    prevRouter="/auction/create/content-category"
                    nextRouter="/auction/create/choose-auction-items"
                />
                </div>
            </div>
            </div>
        </div>
        </div>
    );
    };

    export default ChooseItems;
