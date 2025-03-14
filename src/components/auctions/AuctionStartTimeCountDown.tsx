import React, { useState, useEffect } from "react";

interface AuctionStartTimeCountDownProps {
  targetTime: Date | string;
  setChangeAuctionStatus?: (start: boolean) => void;
}

const AuctionStartTimeCountDown = ({ targetTime, setChangeAuctionStatus }: AuctionStartTimeCountDownProps) => {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(targetTime));

  function calculateTimeLeft(target: Date | string) {
    if (!target) return null;

    const now = Date.now();
    const endTime = new Date(target).getTime();
    const difference = endTime - now;

    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return null;
  }

  useEffect(() => {
    if (!targetTime) return;

    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft(targetTime);
      setTimeLeft(newTimeLeft);

      if (!newTimeLeft) {
        clearInterval(timer);
        setChangeAuctionStatus?.(true);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetTime, setChangeAuctionStatus]);

  if (!timeLeft) return null;

  return (
    <div className="flex flex-col items-center justify-center w-[350px] h-[210px] bg-gradient-to-r from-gray-100 to-gray-200 p-6 rounded-2xl shadow-lg">
      <p className="text-gray-700 text-lg font-semibold">Auction Starts in</p>
      <div className="flex items-center gap-2 mt-3 text-xl font-bold text-white bg-red-500 px-4 py-2 rounded-lg shadow-md animate-pulse">
        {timeLeft.days > 0 && (
          <span className="flex items-center gap-1">
            <span className="w-[20px]">{timeLeft.days}</span> <span className="text-xl">d</span>
          </span>
        )}
        {timeLeft.hours > 0 && (
          <span className="flex items-center gap-1">
            <span className="w-[20px]">{timeLeft.hours}</span> <span className="text-xl">h</span>
          </span>
        )}
        {timeLeft.minutes > 0 && (
          <span className="flex items-center gap-1">
            <span className="w-[20px]">{timeLeft.minutes}</span> <span className="text-xl">m</span>
          </span>
        )}
        <span className="flex items-center gap-2">
          <span className="w-[20px]">{String(timeLeft.seconds).padStart(2, "0")}</span>
          <span className="text-xl">s</span>
        </span>
      </div>
    </div>
  );
};

export default AuctionStartTimeCountDown;
