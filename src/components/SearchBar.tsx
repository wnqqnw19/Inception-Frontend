"use client";

import SearchBarIcon from "@/app/assets/images/creator/search-bar.svg";
import Image from "next/image";
import {
  useState,
  useEffect,
  useImperativeHandle,
  Ref,
  forwardRef,
} from "react";
import debounce from "lodash/debounce";
interface SearchBarProps {
  data: { genre: string; hashtag: string }[];
  onSearchResults: (
    results: { genre: React.ReactNode; hashtag: string }[]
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
      const results = data
        .filter((item) =>
          item.genre.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .map((item) => ({
          genre: highlightMatch(item.genre, searchTerm),
          hashtag: item.hashtag,
        }));

      onSearchResults(results);
    }, 300);

    useEffect(() => {
      debouncedSearch(searchTerm);
      return () => debouncedSearch.cancel();
    }, [searchTerm, data]);

    useImperativeHandle(ref, () =>( {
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
          className="peer block w-full rounded-md border-[#00000020] border-[1px] py-2 pl-[44px] text-sm outline-2 placeholder:text-gray-500 bg-[#F264230A]"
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
