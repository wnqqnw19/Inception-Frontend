"use client";

import OwnershipDropdown from "@/components/ui/OnwershipDropdown";
import { useState } from "react";

const OwnerShipSection = () => {
  const [ownership, setOwnership] = useState<string | null>(null);
  const [transferability, setTransferability] = useState<string | null>(null);

  const ownershipOptions = [{ name: "Exclusive" }, { name: "Non-Exclusive" }];

  const transferabilityOptions = [
    { name: "Non-transferable" },
    { name: "Transferable" },
  ];

  return (
    <div className="flex flex-col w-full sm:w-[400px] md:w-[610px] lg:w-[808px] mx-auto">
      <p className="text-lg sm:text-[21px] md:text-[32px] leading-6 sm:leading-[26px] md:leading-[42px] font-medium md:font-bold mb-6 md:mb-10 text-black text-center">
        Ownership and transferability for digital video collectibles
      </p>

      <div className="border rounded-xl sm:rounded-2xl px-4 sm:px-8 pb-6 sm:pb-8 border-[#cbd0d7] mb-4">
        <div className="divide-y divide-[#cbd0d7]">
          <OwnershipDropdown
            title="Ownership"
            items={ownershipOptions}
            onSelect={(selected) => setOwnership(selected)}
          />

          <OwnershipDropdown
            title="Transferability"
            items={transferabilityOptions}
            onSelect={(selected) => setTransferability(selected)}
          />
        </div>
      </div>
    </div>
  );
};

export default OwnerShipSection;
