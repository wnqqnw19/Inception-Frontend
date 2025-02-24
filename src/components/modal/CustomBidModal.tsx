import { useEffect, useState } from "react";
import Image from "next/image";
import ModalCancelIcon from "@/assets/images/bidder/modal-cancel.svg";
import DocumentIcon from "@/assets/images/bidder/document.svg";
import { CustomSpinner } from "@/components/ui/CustomSpinner";
import {
  checkWalletBalance,
  getAuctionEndTime,
  placeBid,
} from "@/services/auctionService";

interface CustomBidModalProps {
  onClose: () => void;
  setEndAuction: (end: boolean) => void;
  // setLoading: () => void;
  currentBidPrice: number;
  selectedAuctionId: number;
  endtime: string;
  totalBids: number;
  priceUnit: string;
}

interface BidOptionProps {
  label: string;
  price: string;
}

const BidOption = ({ label, price }: BidOptionProps) => (
  <div className="flex flex-col gap-1 text-center ">
    <div className="flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] w-full h-[53px] p-px rounded-full">
      <button className="bg-white hover:bg-gradient-to-r hover:from-[#F26423] hover:to-[#FEE403] hover:text-white text-black px-8 py-2 text-base font-bold rounded-full w-[250px] sm:w-[193px] h-full">
        {label}
      </button>
    </div>
    <p className="text-sm font-semibold text-[#707070]">{price}</p>
  </div>
);

// Main Component
const CustomBidModal = ({
  onClose,
  setEndAuction,
  selectedAuctionId,
  currentBidPrice,
  totalBids,
  endtime,
  priceUnit,
}: // setLoading,
CustomBidModalProps) => {
  const [timeLeft, setTimeLeft] = useState<string>("");
  const [daysLeft, setDaysLeft] = useState<number>(0);
  const [hoursLeft, setHoursLeft] = useState<number>(0);
  const [minutesLeft, setMinutesLeft] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);

  const [loading, setLoading] = useState(false);
  const [userBalance, setUserBalance] = useState<number>(0);
  const [currentBid, setCurrentBid] = useState<number>(0);
  const [bidAmount, setBidAmount] = useState<string>("");
  const [insufficientFunds, setInsufficientFunds] = useState(false);

  const [error, setError] = useState<string>("");

  // useEffect(() => {
  //   async function fetchAuctionDetails() {
  //     try {
  //       const { data } = await axios.get(
  //         `${API_BASE_URL}/auction/${selectedAuctionId}`,
  //         { headers: { "ngrok-skip-browser-warning": "69420" } }
  //       );

  //       console.log(data);

  //       setCurrentBid(data.highestBid);
  //     } catch (error: any) {
  //       console.error("Failed to fetch auction details");
  //     }
  //   }

  //   fetchAuctionDetails();
  // }, [selectedAuctionId]);

  useEffect(() => {
    const endTime = new Date(endtime);

    console.log("end time in customBidModal", endTime);

    const updateTimeLeft = () => {
      const now = new Date();
      const remainingTime = endTime.getTime() - now.getTime();

      if (remainingTime > 0) {
        const days = Math.floor(remainingTime / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (remainingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor(
          (remainingTime % (1000 * 60 * 60)) / (1000 * 60)
        );
        const seconds = Math.floor((remainingTime % (1000 * 60)) / 1000);

        setDaysLeft(days);
        setHoursLeft(hours);
        setMinutesLeft(minutes);
        setSecondsLeft(seconds);

        const formattedTime = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        setTimeLeft(formattedTime);
      } else {
        setTimeLeft("Auction ended");
        clearInterval(interval);
      }
    };
    updateTimeLeft();
    const interval = setInterval(updateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (Number(timeLeft) === 0) {
      setEndAuction(true);
    }
  }, [timeLeft])
  useEffect(() => {
    setCurrentBid(currentBidPrice);
  }, [currentBidPrice]);

  const validateBid = (value: string) => {
    const trimmedValue = value.trim();
    if (trimmedValue === "") {
      setError("Please enter a bid amount");
      return "";
    }

    const numValue = parseFloat(value);

    if (isNaN(numValue)) {
      setError("Invalid number.");
      return "";
    }
    if (numValue <= 0) {
      setError("Bid must be greater than zero.");
      return "";
    }

    if (numValue < currentBid + 0.001) {
      setError(`Bid must be at least ${(currentBid + 0.001).toFixed(4)} ETH.`);
      return "";
    }

    if (!/^\d+(\.\d{1,4})?$/.test(value)) {
      setError("Maximum 4 decimal places allowed.");
      return "";
    }

    setError("");
    return numValue;
  };

  const handleClickReviewBid = async () => {
    setLoading(true);
    const validBid = validateBid(bidAmount.toString());

    if (validBid === "") {
      setLoading(false);
      return;
    }

    const formattedBalance = await checkWalletBalance();
    setLoading(false);

    if (formattedBalance !== null) {
      setUserBalance(formattedBalance);

      if (validBid > formattedBalance) {
        setInsufficientFunds(true);
      } else {
        setInsufficientFunds(false);
        console.log("Place Bid ...");
        try {
          setLoading(true);
          const response = await placeBid(selectedAuctionId, bidAmount);

          if (response) {
            console.log("Bid placed Successfully:", response);
            setCurrentBid(parseFloat(bidAmount));
            setBidAmount("");
            setLoading(false);
          }
        } catch (error) {
          console.error("Bid failed:", error);
          setLoading(false);
          alert("Bid failed");
        }
      }
    } else {
      console.error("Failed to retrieve wallet balance.");
    }
  };

  return (
    <>
      <div className="w-full h-full flex justify-center items-center relative">
        {/* {loading && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-white flex items-center justify-center">
            <CustomSpinner />
          </div>
        )} */}
        <div className="flex flex-col justify-center items-center bg-white rounded-2xl border relative">
          <button
            className="absolute top-6 right-6 text-gray-600 hover:text-gray-800"
            onClick={onClose}
          >
            <Image
              src={ModalCancelIcon}
              alt="Cancel Modal"
              width={20}
              height={20}
            />
          </button>

          <div className="flex flex-col items-start gap-6 min-w-[370px] max-w-[729px] h-full md:h-[447px] p-6">
            <h2 className="text-2xl font-bold text-center">Place your bid</h2>

            <div className="flex flex-col gap-2 text-start">
              <p className="text-base font-semibold text-[#010101]">
                {priceUnit?.toUpperCase() === "USD" ? "$" : ""}
                {currentBidPrice} {priceUnit.toLowerCase()} + $22.49 shipping
              </p>
              <p className="text-base text-[#707070]">approx. US $50</p>
              <div className="text-base text-[#707070]">
                {totalBids} bids · {timeLeft} Left
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex justify-between items-start gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  <BidOption label="Bid Video 144p" price="approx. US $27.51" />
                  <BidOption label="Bid Video 240p" price="approx. US $27.51" />
                  <BidOption label="Bid Video 360p" price="approx. US $27.51" />
                </div>
                <div className="flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full w-[54px] h-[54px]">
                  <Image
                    src={DocumentIcon}
                    alt="Document Icon"
                    width={36}
                    height={36}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <p className="text-xl font-bold text-[#010101]">Your max Bid</p>
                <div className="flex flex-col md:flex-row justify-between gap-3">
                  <div className="flex flex-col gap-1 w-full md:w-[453px]">
                    <div className="flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full p-px h-[55px]">
                      <input
                        type="text"
                        step="0.0001"
                        min={currentBid + 0.001}
                        value={bidAmount}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (/^\d*\.?\d*$/.test(value) || value === "") {
                            setBidAmount(value);
                          }
                        }}
                        placeholder="Enter your bid"
                        className="w-full h-full rounded-full px-8 py-4 bg-white outline-none"
                      />
                    </div>
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                    {insufficientFunds && (
                      <p className="text-red-500 text-sm">
                        Insufficient funds! Please check your balance
                      </p>
                    )}
                    <p className="text-base text-[#707070]">
                      Enter {priceUnit?.toUpperCase() === "USD" ? "$" : ""}
                      {currentBidPrice} {priceUnit.toLowerCase()} or more.
                    </p>
                  </div>
                  <button
                    onClick={handleClickReviewBid}
                    disabled={loading}
                    className="flex justify-center items-center gap-3 bg-gradient-to-r from-[#F26423] to-[#FEE403] text-white w-[216px] h-[53px] py-4 px-8 rounded-full text-base font-bold"
                  >
                    Review bid
                    {loading && (
                      <svg
                        className="animate-spin -ml-1 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomBidModal;
