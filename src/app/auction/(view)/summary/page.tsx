"use client";

import Image from "next/image";
import { getAssetsForSummary } from "@/api/asset";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Asset, GroupedAssets } from "@/types/index";
import { CustomSpinner } from "@/components/ui/CustomSpinner";

let assets: Asset[] = [];

const SummaryPage = () => {
  const router = useRouter();
  const [auctionAssets, setAuctionAssets] = useState<GroupedAssets[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string | null>(null);

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          return;
        }
        const results = await getAssetsForSummary(token);
        if (results) {
          assets = results.assets;
        } else {
          console.error("Failed to fetch assets or no data available.");
        }
        // Group assets by groupId
        const groupedAssets: any = Object.values(
          assets.reduce(
            (groups: Record<number, GroupedAssets>, asset: Asset) => {
              if (!groups[asset.groupId]) {
                groups[asset.groupId] = {
                  groupId: asset.groupId,
                  assets: [],
                };
              }
              groups[asset.groupId].assets.push(asset);
              return groups;
            },
            {}
          )
        );
        setAuctionAssets(groupedAssets);
        setLoading(false);
      } catch (error: any) {
        setErrors(error.message);
        setLoading(false);
      }
    };
    fetchAssets();
  }, []);

  if (errors) {
    return <div className="text-center text-red-500">Error: {errors}</div>;
  }

  const handleClickNextButton = () => {
    router.push("/auction/upcoming");
  };

  return (
    <>
      {loading ? (
        <div className="w-full min-h-[calc(100vh-262px)] flex justify-center items-center">
          <CustomSpinner />
        </div>
      ) : (
        <div className="container mx-auto pt-9 sm:pt-11 max-w-[1200px] px-5 sm:px-10 md:px-16">
          <p className="text-36 mb-10 text-black text-center">Summary</p>
          <div className="flex flex-col gap-5 divide-y divide-gray-500">
            {auctionAssets.map((group, index) => (
              <div key={index} className="flex flex-col gap-3 py-4">
                <span className="w-fit px-5 py-2 text-xl font-normal rounded-lg bg-[#F26423] text-white">
                  Auction Item #{group.groupId}
                </span>
                {group.assets.map((asset, index) => (
                  <div
                    key={asset.id}
                    className="flex flex-col lg:flex-row justify-between ml-1 sm:ml-10 pt-3 pb-3 gap-5"
                  >
                    <div className="flex flex-col gap-2">
                      <p className="text-14 font-semibold"> {asset.title}</p>
                      {asset.exclusive && (
                        <p className="text-14"> {asset.exclusive}</p>
                      )}
                      {asset.transferrable && (
                        <p className="text-14">{asset.transferrable}</p>
                      )}
                      {asset.term && <p className="text-14"> {asset.term}</p>}
                      {asset.license && (
                        <p className="text-14"> {asset.license}</p>
                      )}
                      {asset.copyright && (
                        <p className="text-14">{asset.copyright}</p>
                      )}
                      {asset.royalty && (
                        <p className="text-14">{asset.royalty}</p>
                      )}
                    </div>

                    {index == 0 && (
                      <div className="hidden lg:flex flex-col">
                        <p className="font-semibold">
                          {asset.group.priceType === "Auction"
                            ? "Auction"
                            : "Buy it Now"}
                        </p>
                        <p>
                          {asset.group.priceType === "Auction"
                            ? "Starting Bid"
                            : "Fee"}
                          :{" "}
                          {asset.group.priceUnit?.toUpperCase() === "USD"
                            ? "$"
                            : ""}
                          {asset.group.price} {asset.group.priceUnit || ""}
                        </p>

                        <div className="flex flex-col gap-1 mt-3">
                          {asset.group.wallets.map((wallet, index) =>
                            wallet.address ? (
                              <div key={index} className="text-14">
                                Wallet #{index + 1}: {wallet.address} -{" "}
                                {wallet.percentage}%
                              </div>
                            ) : null
                          )}
                        </div>
                      </div>
                    )}

                    {index === group.assets.length - 1 && (
                      <div className="flex lg:hidden flex-col">
                        <p className="font-semibold">
                          {asset.group.priceType === "Auction"
                            ? "Auction"
                            : "Buy it Now"}
                        </p>
                        <p>
                          {asset.group.priceType === "Auction"
                            ? "Starting Bid"
                            : "Fee"}
                          :{" "}
                          {asset.group.priceUnit?.toUpperCase() === "USD"
                            ? "$"
                            : ""}
                          {asset.group.price} {asset.group.unit || ""}
                        </p>
                        <div className="flex flex-col gap-2 sm:gap-1 mt-3 w-fit">
                          {asset.group.wallets.map((wallet, index) => (
                            <div key={index} className="text-14">
                              Wallet #{index + 1}: {wallet.address} -{" "}
                              {wallet.percentage}%
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="w-full flex justify-end md:pr-[174px] xl:pr-0">
            <div className="flex justify-center lg:justify-end items-end gap-6 my-[40px] sm:my-[45px]">
              <button className="next-button" onClick={handleClickNextButton}>
                Next
                <Image
                  src="/creator/next-arrow.svg"
                  alt="Previous Icon"
                  width={24}
                  height={24}
                  className="w-5 sm:w-6"
                />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SummaryPage;
