import React, { useState, useEffect } from "react";
const CountdownToAuction = ({
  targetTime,
//   onAuctionStart,
}: {
  targetTime: Date;
//   onAuctionStart: () => void;
}) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const now = new Date();
    const difference = targetTime.getTime() - now.getTime();

    if (difference > 0) {
      return {
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) * 60),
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
        // onAuctionStart();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) return null;

  return (
    <div className="text-center">
      <h2 className="text-lg font-bold">Auction starts in:</h2>
      <div className="text-xl font-semibold">
        {timeLeft.minutes}:{String(timeLeft.seconds).padStart(2, "0")}
      </div>
      <p>See you guys in a minute!</p>
    </div>
  );
};

export default CountdownToAuction;
