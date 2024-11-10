"use client";

import SearchBarIcon from "@/app/assets/searchbar.svg";
import Image from "next/image";
import { useState, useEffect } from "react";

interface SearchBarProps {
  onSearch: (term: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [searchTerm, SetSearchTerm] = useState<string>("");

  useEffect(() => {
    const deplyDebounce = setTimeout(() => {
      onSearch(searchTerm);
    }, 300);

    return () => clearTimeout(deplyDebounce);
  }, [searchTerm, onSearch]);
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
          SetSearchTerm(e.target.value);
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
};

export default SearchBar;
