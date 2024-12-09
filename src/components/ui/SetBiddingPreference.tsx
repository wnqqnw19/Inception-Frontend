import { forwardRef, useImperativeHandle, useState } from "react";
import Image from "next/image";
import PlusIcon from "@/assets/images/creator/plus.svg";

interface SetBiddingPreferenceProps {
  groupId: number;
}

const SetBiddingPreference = forwardRef(
  ({ groupId }: SetBiddingPreferenceProps, ref) => {
    const [startingBidCurrency, setStartingBidCurrency] = useState("USDT");
    const [winningBidCurrency, setWinningBidCurrency] = useState("USDT");
    const [feeCurrency, setFeeCurrency] = useState("USDT");

    const [fee, setFee] = useState("");
    const [startingBid, setStartingBid] = useState("");
    const [minWinningBid, setMinWinningBid] = useState("");

    const [wallets, setWallets] = useState([
      { address: "", percentage: 0 },
      { address: "", percentage: 0 },
    ]);

    const [errors, setErrors] = useState({
      wallets: "",
      fee: "",
      startingBid: "",
      minWinningBid: "",
    });

    const validateStartingBid = () => {
      if (!startingBid) {
        setErrors((prev) => ({
          ...prev,
          startingBid: "Starting Bid cannot be empty.",
        }));
        return false;
      }
      const numericValue = parseFloat(startingBid);
      if (isNaN(numericValue) || numericValue <= 0) {
        setErrors((prev) => ({
          ...prev,
          startingBid: "Starting Bid must be a positive number.",
        }));
        return false;
      }
      setErrors((prev) => ({ ...prev, startingBid: "" }));
      return true;
    };

    const validateMinWinningBid = () => {
      if (!minWinningBid) {
        setErrors((prev) => ({
          ...prev,
          minWinningBid: "Minimum Winning Bid cannot be empty.",
        }));
        return false;
      }
      const numericValue = parseFloat(minWinningBid);
      if (isNaN(numericValue) || numericValue <= 0) {
        setErrors((prev) => ({
          ...prev,
          minWinningBid: "Minimum Winning Bid must be a positive number.",
        }));
        return false;
      }
      if (numericValue > parseFloat(startingBid)) {
        setErrors((prev) => ({
          ...prev,
          minWinningBid: "Minimum Winning Bid cannot exceed Starting Bid.",
        }));
        return false;
      }
      setErrors((prev) => ({ ...prev, minWinningBid: "" }));
      return true;
    };

    const validateFee = () => {
      if (!fee) {
        setErrors((prev) => ({ ...prev, fee: "Fee cannot be empty." }));
        return false;
      }
      const numericValue = parseFloat(fee);
      if (isNaN(numericValue) || numericValue < 0) {
        setErrors((prev) => ({
          ...prev,
          fee: "Fee must be a non-negative number.",
        }));
        return false;
      }
      setErrors((prev) => ({ ...prev, fee: "" }));
      return true;
    };

    const handleInputChange = (index: number, field: string, value: string) => {
      setWallets((prevWallets) =>
        prevWallets.map((wallet, i) =>
          i === index ? { ...wallet, [field]: value } : wallet
        )
      );
    };

    const validateWallets = () => {
      let totalPercentage = 0;
      for (const wallet of wallets) {
        if (!wallet.address.trim()) {
          setErrors((prev) => ({
            ...prev,
            wallets: "All wallet addresses must be filled.",
          }));
          return false;
        }
        if (!/^0x[a-fA-F0-9]{40}$/.test(wallet.address)) {
          setErrors((prev) => ({
            ...prev,
            wallets: "Invalid wallet address format.",
          }));
          return false;
        }

        const percentage = Number(wallet.percentage);

        if (percentage < 0 || percentage > 100) {
          setErrors((prev) => ({
            ...prev,
            wallets: "Percentages must be between 0 and 100.",
          }));
          return false;
        }
        totalPercentage += percentage;
      }
      
      if (totalPercentage !== 100) {
        setErrors((prev) => ({
          ...prev,
          wallets: "Total percentage must equal 100%.",
        }));
        return false;
      }

      if (totalPercentage > 100) {
        setErrors((prev) => ({
          ...prev,
          wallets: "Total percentage cannot exceed 100%.",
        }));
        return false;
      }

      setErrors((prev) => ({ ...prev, wallets: "" }));
      return true;
    };

    const addWallet = () => {
      setWallets((prevWallets) => [
        ...prevWallets,
        { address: "", percentage: 0 },
      ]);
    };

    useImperativeHandle(ref, () => ({
      validateStartingBid,
      validateMinWinningBid,
      validateFee,
      validateWallets,

      getValues: () => ({
        fee,
        startingBid,
        minWinningBid,
        wallets,
      }),
    }));

    return (
      <div className="flex flex-col w-full lg:w-[679px] h-fit border border-[#01010133] rounded-2xl p-8 gap-8">

        <div className="flex flex-col gap-[14px]">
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
                    value={startingBid}
                    onChange={(e) => setStartingBid(e.target.value)}
                    onBlur={validateStartingBid}
                  />
                  <select
                    className="text-16 border rounded-md border-[#01010133] h-[29px] outline-orange-300 px-2"
                    value={startingBidCurrency}
                    onChange={(e) => setStartingBidCurrency(e.target.value)}
                  >
                    <option value="ETH">ETH</option>
                    <option value="USDT">USDT</option>
                  </select>
                </div>
              </div>
              {errors.startingBid && (
                <p className="text-red-500 text-sm text-end">
                  {errors.startingBid}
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
                    value={minWinningBid}
                    onChange={(e) => setMinWinningBid(e.target.value)}
                    onBlur={validateMinWinningBid}
                  />
                  <select
                    className="text-16 border rounded-md border-[#01010133] h-[29px] outline-orange-300 px-2"
                    value={winningBidCurrency}
                    onChange={(e) => setWinningBidCurrency(e.target.value)}
                  >
                    <option value="ETH">ETH</option>
                    <option value="USDT">USDT</option>
                  </select>
                </div>
              </div>
              {errors.minWinningBid && (
                <p className="text-red-500 text-sm text-end">
                  {errors.minWinningBid}
                </p>
              )}
              <li className="text-16">Can be 0</li>
            </div>
          </div>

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
                    onChange={(e) => setFee(e.target.value)}
                    onBlur={validateFee}
                  />
                  <select
                    className="text-16 border rounded-md border-[#01010133] h-[29px] outline-orange-300 px-2"
                    value={feeCurrency}
                    onChange={(e) => setFeeCurrency(e.target.value)}
                  >
                    <option value="ETH">ETH</option>
                    <option value="USDT">USDT</option>
                  </select>
                </div>
              </div>
              {errors.fee && (
                <p className="text-red-500 text-sm text-end">{errors.fee}</p>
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
                    onBlur={validateWallets}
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
                      handleInputChange(index, "percentage", e.target.value)
                    }
                    onBlur={validateWallets}
                  />
                  <span className="text-16">%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        {errors.wallets && (
          <p className="text-red-500 text-sm">{errors.wallets}</p>
        )}
        <div className="flex justify-between">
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
  }
);

export default SetBiddingPreference;
