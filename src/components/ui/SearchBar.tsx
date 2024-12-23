"use client";

import { useState, useEffect, useImperativeHandle, forwardRef } from "react";
import Image from "next/image";
import debounce from "lodash/debounce";
import SearchBarIcon from "@/assets/images/creator/search-bar.svg";

type ItemDataProps = {
  genre: string;
  hashtag: string;
};

interface SearchBarProps {
  data: { genre: string; hashtag: string }[];
  onSearchResults: (
    results: ItemDataProps[]
  ) => void;
}

export interface SearchBarRef {
  resetSearchTerm: () => void;
}

const SearchBar = forwardRef<SearchBarRef, SearchBarProps>(
  ({ data, onSearchResults }: SearchBarProps, ref) => {
    const [searchTerm, setSearchTerm] = useState<string>("");

    const highlightMatch = (text: string, term: string): React.ReactNode => {
      if (!term) return text;

      const regex = new RegExp(`(${term})`, "gi");
      const parts = text.split(regex);

      return parts.map((part, index) =>
        part.toLowerCase() === term.toLowerCase() ? (
          <span key={index} className="text-[#f92222] font-semibold">
            {part}
          </span>
        ) : (
          part
        )
      );
    };

    const debouncedSearch = debounce((term: string) => {
      const results: any[] = data
        .filter((item) => item.genre.toLowerCase().includes(term.toLowerCase()))
        .map((item) => ({
          genre: highlightMatch(item.genre, term),
          hashtag: item.hashtag,
        }));

      onSearchResults([...results]);
    }, 300);

    useEffect(() => {
      debouncedSearch(searchTerm);
      return () => debouncedSearch.cancel();
    }, [searchTerm, data]);

    useImperativeHandle(ref, () => ({
      resetSearchTerm: () => setSearchTerm(""),
    }));

    return (
      <div className="relative flex flex-1 flex-shrink-0 mt-10">
        <label htmlFor="search" className="sr-only">
          Search
        </label>
        <input
          type="text"
          placeholder="Search..."
          className="peer block w-full rounded-md outline-orange-300 border-[#00000020] border-[1px] py-2 pl-[44px] text-sm outline-2 placeholder:text-gray-500 bg-[#F264230A]"
          onChange={(e) => {
            setSearchTerm(e.target.value);
          }}
          value={searchTerm}
        />
        <Image
          src={SearchBarIcon}
          alt="SearchBar"
          className="w-[15px] h-[15px] absolute top-[14px] left-4"
        />
      </div>
    );
  }
);

export default SearchBar;
