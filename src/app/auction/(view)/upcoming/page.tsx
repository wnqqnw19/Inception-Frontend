"use client";

import Image from "next/image";
import { getUpcomingData } from "@/api/asset";
import { useEffect, useState } from "react";
import { CustomSpinner } from "@/components/ui/CustomSpinner";
import { useRouter } from "next/navigation";
import { AuctionForUpcoming } from "@/types/index";

const UpcomingAuctionPage = () => {
  const router = useRouter();
  const [upcomingData, setUpcomingData] = useState<AuctionForUpcoming[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string | null>(null);

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const token = localStorage.getItem("token");
        const userId = localStorage.getItem("userId");
        if (!token || !userId) return;

        const data = await getUpcomingData(token, userId);

        setUpcomingData(data?.assets);
        setLoading(false);
      } catch (error: any) {
        setErrors(error.message);
        setLoading(false);
      }
    };
    fetchAssets();
  }, []);

  useEffect(() => {
    console.log(upcomingData);
  }, [upcomingData]);

  if (errors) {
    return <div className="text-center text-red-500">Error: {errors}</div>;
  }

  const handleClickNextButton = () => {
    router.push("/creator/auction");
  };

  return (
    <>
      {loading ? (
        <div className="w-full min-h-[calc(100vh-262px)] flex justify-center items-center">
          <CustomSpinner />
        </div>
      ) : (
        <div className="container mx-auto pt-9 sm:pt-11 max-w-[1200px] px-5 sm:px-10 md:px-16">
          <p className="text-36 mb-10 text-black text-center">
            Upcoming Auction
          </p>
          {upcomingData.map((auction) => (
            <div key={auction.auctionId} className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <div className="text-20 flex flex-wrap">
                  Auction begins on &nbsp;
                  <p className="text-red-500 font-semibold">
                    {auction.start_Date}
                  </p>{" "}
                  &nbsp; at &nbsp;
                  <p className="text-red-500 font-semibold">
                    {auction.start_Time}
                  </p>
                  <p className="text-red-500 font-semibold ml-2">
                    {" "}
                    {auction.timezone}
                  </p>
                  (TimeZone)
                </div>
                <div className="text-20 flex gap-2">
                  <p>Live Time:</p>
                  <p className="text-red-500 font-semibold">
                    {auction.live_duration}&nbsp;minutes
                  </p>
                </div>
                <div className="text-20 flex gap-2">
                  <p>Bidding continues for:</p>
                  <p className="text-red-500 font-semibold">
                    {auction.bidding_duration.value}{" "}
                  </p>
                  <p className="text-red-500 font-semibold">
                    {auction.bidding_duration.unit}{" "}
                  </p>
                </div>
              </div>

              {/* <p className="text-20">
                Save auction time to Google Calendar, Outlook Calendar, Apple
                Calendar
              </p> */}

              <div className="flex flex-col gap-1">
                <div className="text-20 flex gap-1">
                  Auction Content:{" "}
                  <p className="text-red-500 font-semibold ml-1">
                    {auction.video_content}
                  </p>
                  –{" "}
                  <p className="text-red-500 font-semibold">
                    {auction.subContent.join(", ")}
                  </p>
                </div>
              </div>
              <p className="text-xl sm:text-2xl leading-6 sm:leading-8 font-bold text-[#000000]">
                Assets in Auction
              </p>

              <div className="flex flex-col gap-5 divide-y divide-gray-500">
                {auction.groups.map((group, index) => (
                  <div key={index} className="flex flex-col gap-3 py-4">
                    <span className="w-fit px-5 py-2 text-xl font-normal rounded-lg bg-[#F26423] text-white">
                      Asset #{group.groupId}
                    </span>
                    {group.asset.map((asset, index) => (
                      <div
                        key={asset.id}
                        className="flex flex-col lg:flex-row justify-start ml-1 sm:ml-10 pt-3 pb-3 gap-5"
                      >
                        <div className="flex flex-col gap-2 w-full sm:w-[550px]">
                          <p className="text-14 font-semibold">{asset.title}</p>
                          {asset.exclusive && (
                            <p className="text-14">{asset.exclusive}</p>
                          )}
                          {asset.transferrable && (
                            <p className="text-14">{asset.transferrable}</p>
                          )}
                          {asset.term && (
                            <p className="text-14">{asset.term}</p>
                          )}
                          {asset.license && (
                            <p className="text-14">{asset.license}</p>
                          )}
                          {asset.copyright && (
                            <p className="text-14">{asset.copyright}</p>
                          )}
                          {asset.royalty && (
                            <p className="text-14">{asset.royalty}</p>
                          )}
                        </div>

                        {index === 0 && (
                          <div className="hidden lg:flex flex-col">
                            <p className="font-semibold">
                              {group.priceType === "Auction"
                                ? "Auction"
                                : "Buy it Now"}
                            </p>
                            <p>
                              {group.priceType === "Auction"
                                ? "Starting Bid"
                                : "Fee"}
                              :{" "}
                              {group.priceUnit?.toUpperCase() === "USD"
                                ? "$"
                                : ""}
                              {group.price} {group.priceUnit || ""}
                            </p>
                          </div>
                        )}

                        {index === group.asset.length - 1 && (
                          <div className="flex lg:hidden flex-col">
                            <p className="font-semibold">
                              {group.priceType === "Auction"
                                ? "Auction"
                                : "Buy it Now"}
                            </p>
                            <p>
                              {group.priceType === "Auction"
                                ? "Starting Bid"
                                : "Fee"}
                              :{" "}
                              {group.priceUnit?.toUpperCase() === "USD"
                                ? "$"
                                : ""}
                              {group.price} {group.priceUnit || ""}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}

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

export default UpcomingAuctionPage;
