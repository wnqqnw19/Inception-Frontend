import React, { useState, useEffect } from "react";

interface CountdownToAuctionProps {
  targetTime: Date | string;
  setChangeAuctionStatus?: (start: boolean) => void;
}
const CountdownToAuction = ({
  targetTime,
  setChangeAuctionStatus,
}: CountdownToAuctionProps) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    if (!targetTime) {
      return null;
    }

    const now = new Date().getTime();
    const endTime = new Date(targetTime).getTime();
    const difference = endTime - now;

    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      return null;
    }
  }

  useEffect(() => {
    const timer = setInterval(() => {
      const time = calculateTimeLeft();
      setTimeLeft(time);

      if (!time) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!timeLeft) {
      if (setChangeAuctionStatus) {
        setChangeAuctionStatus(true);
      }
    }
  }, [timeLeft, setChangeAuctionStatus]);

  if (!timeLeft) return null;

  return (
    <div className="text-center text-black w-[145px] flex flex-col justify-center items-center gap-3">
      <div className="text-lg font-bold text-red-500 flex items-center justify-end gap-1 text-white bg-red-500 px-4 py-2 rounded-lg shadow-md animate-pulse">
        {timeLeft.days >= 1 && (
          <div className="flex items-center gap-[3px]">
            <span className="w-[20px]">{timeLeft.days}</span> <p>d</p>
          </div>
        )}
        {timeLeft.hours > 0 && (
          <div className="flex items-center gap-[3px]">
            <span className="w-[20px]">{timeLeft.hours}</span> <p>h</p>
          </div>
        )}
        {timeLeft.minutes > 0 && (
          <div className="flex items-center gap-[3px]">
            <span className="w-[20px]">{timeLeft.minutes}</span> <p>m</p>
          </div>
        )}
        {timeLeft.seconds > 0 && (
          <div className="flex items-center gap-[3px]">
            <span className="w-[20px]">
              {String(timeLeft.seconds).padStart(2, "0")}
            </span>
            <p>s</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CountdownToAuction;
