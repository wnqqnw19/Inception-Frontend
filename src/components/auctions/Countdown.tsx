import React, { useState, useEffect } from "react";

interface CountdownToAuctionProps {
  targetTime: Date;
  setAuctionStart: (start: boolean) => void;
}
const CountdownToAuction = ({
  targetTime,
  setAuctionStart,
}: CountdownToAuctionProps) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    if (!targetTime) {
      return null;
    }

    const now = new Date();
    const difference = targetTime.getTime() - now.getTime();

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
      setAuctionStart(true);
    }
  }, [timeLeft, setAuctionStart]);

  if (!timeLeft) return null;

  return (
    <div className="text-center text-black flex flex-col justify-center items-center gap-3 mt-4">
      <h2 className="text-xl font-bold">Auction starts in:</h2>
      <div className="text-2xl font-semibold">
        {timeLeft.days >= 1 && `${timeLeft.days} day `}
        {timeLeft.hours != 0 && `${timeLeft.hours} h `}
        {timeLeft.minutes != 0 && `${timeLeft.minutes} min `}
        {timeLeft.seconds != 0 &&
          `${String(timeLeft.seconds).padStart(2, "0")} seconds`}
      </div>
    </div>
  );
};

export default CountdownToAuction;
