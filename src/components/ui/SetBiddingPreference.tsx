import {
  forwardRef,
  use,
  useEffect,
  useImperativeHandle,
  useState,
} from "react";
import Image from "next/image";
import PlusIcon from "@/assets/images/creator/plus.svg";
import RadioButton from "./radio/RadioButton";

const SetBiddingPreference = forwardRef((props, ref) => {
  // const [wallets, setWallets] = useState<number[]>([1, 2]);
  const [wallets, setWallets] = useState<
    { address: string; percentage: number }[]
  >([
    { address: "", percentage: 0 },
    { address: "", percentage: 0 },
  ]);

  const [error, setError] = useState("");
  const [feeError, setFeeError] = useState("");
  const [staringBidError, setStargingBidError] = useState("");
  const [minWinningBidError, setMinWinningBidError] = useState("");

  const [fee, setFee] = useState<string>("");
  const [staringBidVal, setStaringBidVal] = useState("");
  const [minWinningBidVal, setMinWinningBidVal] = useState("");

  const handleInputChange = (
    index: number,
    field: "address" | "percentage",
    value: string | number
  ) => {
    setWallets((prevWallets) =>
      prevWallets.map((wallet, i) =>
        i === index ? { ...wallet, [field]: value } : wallet
      )
    );
  };

  const addWallet = () => {
    setWallets((preWallets) => [...preWallets, { address: "", percentage: 0 }]);
  };

  const validateWallets = () => {
    let totalPercentage = 0;

    for (const wallet of wallets) {
      if (!wallet.address.trim()) {
        setError("All wallet addresses must be filled.");
        return false;
      }
      if (wallet.percentage < 0 || wallet.percentage > 100) {
        setError("Percentages must be between 0 and 100.");
        return false;
      }
      totalPercentage += wallet.percentage;
    }

    if (totalPercentage > 100) {
      setError("Total percentage cannot exceed 100%.");
      return false;
    }

    setError("");
    return true;
  };

  // Staring Bid Value
  const validateStaringBid = (value: string | number) => {
    if (value === null || value === undefined || value === "") {
      setStargingBidError("The Starting Bid cannot be empty.");
      return false;
    }

    const numericValue = parseFloat(value as string);

    if (isNaN(numericValue) || numericValue < 0) {
      setStargingBidError("The fee must be a non-negative number");
      console.log("The fee must be a non-negative number");
      return false;
    }

    setStargingBidError("");
    return true;
  };

  const handleStartingBidInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;
    setStaringBidVal(value);
    validateStaringBid(value);
  };

  // Minimum Winning Bid
  const validateMinWinningBid = (value: string | number) => {
    if (value === null || value === undefined || value === "") {
      setMinWinningBidError("The Minimum winning Bid cannot be empty.");
      return false;
    }

    const numericValue = parseFloat(value as string);

    if (isNaN(numericValue) || numericValue < 0) {
      setMinWinningBidError("The fee must be a non-negative number");
      return false;
    }

    setMinWinningBidError("");
    return true;
  };

  const handleMinWinningBidInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;
    setMinWinningBidVal(value);
    validateMinWinningBid(value);
  };

  // Fee
  const validateFee = (value: string | number | null) => {
    if (value === null || value === undefined || value === "") {
      setFeeError("The fee cannot be empty.");
      return false;
    }

    const numericValue = parseFloat(value as string);

    if (isNaN(numericValue) || numericValue < 0) {
      setFeeError("The fee must be a non-negative number");
      return false;
    }

    setFeeError("");
    return true;
  };

  const handleFeeInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    console.log(value);
    setFee(value);
    validateFee(value);
  };

  useEffect(() => {}, [fee, staringBidVal, minWinningBidVal, wallets]);

  useImperativeHandle(ref, () => ({
    validateWallets,
    validateStaringBid,
    validateMinWinningBid,
    validateFee,
  }));

  return (
    <div className="flex flex-col w-full lg:w-[679px] h-fit border border-[#01010133] rounded-2xl p-8 gap-8">
      <div className="flex flex-col gap-[14px]">
        {/* <RadioButton
          label="Auction"
          isSelected={isSelectedAuctionRadio}
          onClick={handleClickAuctionRadio}
        />
        {isSelectedAuctionRadio && ( */}
        <span className="text-20">Auction</span>
        <div className="flex">
          <div className="w-9"></div>
          <div className="flex flex-col gap-[10x]">
            <div className="flex justify-between">
              <li className="text-16">Starting Bid:</li>
              <div className="flex gap-1">
                <input
                  type="number"
                  className="w-[112px] h-[29px] border rounded-md border-[#01010133] outline-orange-300 indent-3"
                  min="0"
                  step="0.001"
                  value={staringBidVal}
                  onChange={handleStartingBidInputChange}
                />
                <p className="text-16">ETH</p>
              </div>
            </div>
            {staringBidError && (
              <p className="text-red-500 text-sm ml-[22px]">
                {staringBidError}
              </p>
            )}
            <div className=" flex gap-[13px]">
              <li className="text-16">Minimum Winning Bid: </li>
              <div className="flex gap-1">
                <input
                  type="number"
                  className="w-[112px] h-[29px] border rounded-md border-[#01010133] outline-orange-300 indent-3"
                  min="0"
                  step="0.001"
                  value={minWinningBidVal}
                  onChange={handleMinWinningBidInputChange}
                />
                <p className="text-16">ETH</p>
              </div>
            </div>
            {minWinningBidError && (
              <p className="text-red-500 text-sm ml-[22px]">
                {minWinningBidError}
              </p>
            )}
            <li className="text-16">Can be 0</li>
          </div>
        </div>
        {/* )} */}
        {/* <RadioButton
          label="Fixed Fee"
          isSelected={isSelectedFeeRadio}
          onClick={handleClickFixRadio}
        />
        {isSelectedFeeRadio && ( */}
        <span className="text-20">Fixed Fee</span>
        <div className="flex">
          <div className="w-9"></div>
          <div className="flex flex-col gap-[10x]">
            <div className="flex gap-3">
              <li className="text-16">Set fee:</li>
              <div className="flex gap-1">
                <input
                  type="number"
                  className="w-[112px] h-[29px] border rounded-md border-[#01010133] outline-orange-300 indent-3"
                  min="0"
                  step="0.001"
                  value={fee}
                  onChange={handleFeeInputChange}
                />
                <p className="text-16">ETH</p>
              </div>
            </div>
            {feeError && (
              <p className="text-red-500 text-sm ml-[22px]">{feeError}</p>
            )}
            <li className="text-16">Can be 0</li>
          </div>
        </div>
        {/* )} */}
      </div>
      <div className="flex flex-col gap-[6px]">
        {/* Wallet #1 */}
        {wallets.map((wallet, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row justify-between sm:items-center w-full"
          >
            <div className="flex flex-col md:flex-row gap-1">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <span className="text-16 w-[84px] md:w-[75px]">
                  Wallet #{index + 1}
                </span>
                <input
                  type="text"
                  className="input-wallet"
                  placeholder="Wallet Address"
                  value={wallet.address}
                  onChange={(e) =>
                    handleInputChange(index, "address", e.target.value)
                  }
                />
              </div>
              <div className="flex md:justify-between items-center gap-2">
                <span className="text-16">Percentage</span>
                <input
                  type="number"
                  className="input-percentage"
                  min="0"
                  max="100"
                  step="1"
                  value={wallet.percentage}
                  onChange={(e) =>
                    handleInputChange(
                      index,
                      "percentage",
                      Number(e.target.value)
                    )
                  }
                />
                <span className="text-16">%</span>
              </div>
            </div>
          </div>
        ))}
        {/* Wallet #2 */}
        {/* <div className="flex flex-col sm:flex-row justify-between sm:items-center w-full">
          <div className="flex flex-col md:flex-row gap-1">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <span className="text-16 w-[84px] md:w-[72px]">Wallet #2</span>
              <input type="text" className="input-wallet" placeholder="" />
            </div>
            <div className="flex md:justify-between items-center gap-2">
              <span className="text-16">Percentage</span>
              <input
                type="number"
                className="input-percentage"
                min="0"
                max="100"
                step="1"
              />
              <span className="text-16">%</span>
            </div>
          </div>
        </div> */}
      </div>
      {error && <p className="text-red-500">{error}</p>}
      <div>
        <button
          onClick={addWallet}
          className="w-[140px] h-[40px] rounded-[4px] border border-[#010101] flex justify-center items-center gap-2"
        >
          <Image src={PlusIcon} alt="Plus Icon" width={20} height={20} />
          <span className="text-18">Add Wallet</span>
        </button>
      </div>
    </div>
  );
});

export default SetBiddingPreference;
