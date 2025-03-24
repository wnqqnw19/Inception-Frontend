import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import Image from "next/image";
import PlusIcon from "@/assets/images/creator/plus.svg";
import RadioButton from "./radio/RadioButton";

interface SetBiddingPreferenceProps {
  groupId: number;
}

const SetBiddingPreference = forwardRef(
  ({ groupId }: SetBiddingPreferenceProps, ref) => {
    const [startingBidCurrency, setStartingBidCurrency] = useState("ETH");
    const [feeCurrency, setFeeCurrency] = useState("ETH");

    const [fee, setFee] = useState("");
    const [startingBid, setStartingBid] = useState("");
    const [selectedOption, setSelectedOption] = useState("");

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
      if (startingBid.trim() === "") {
        setErrors((prev) => ({
          ...prev,
          startingBid: "Starting Bid cannot be empty.",
        }));
        return false;
      }

      const numericValue = Number(startingBid);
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

    const validateFee = () => {
      if (fee.trim() === "") {
        setErrors((prev) => ({ ...prev, fee: "Fee cannot be empty." }));
        return false;
      }

      const numericValue = Number(fee);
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
      const updatedWallets = [...wallets];
      updatedWallets[index] = { ...updatedWallets[index], [field]: value };

      const filledWallets = updatedWallets.filter((wallet) =>
        wallet.address.trim()
      );

      if (filledWallets.length === 1) {
        filledWallets[0].percentage = 100;
      } else if (filledWallets.length === 2) {
        if (field === "percentage") {
          updatedWallets[index].percentage = Math.min(
            Math.max(Number(value), 0),
            100
          );
          const otherIndex = index === 0 ? 1 : 0;
          updatedWallets[otherIndex].percentage =
            100 - updatedWallets[index].percentage;
        }
      }

      setWallets(updatedWallets);
    };

    const validateWallets = () => {
      let totalPercentage = 0;
      const addressSet = new Set();
      const filledWallets = wallets.filter((wallet) => wallet.address.trim());

      if (filledWallets.length === 0) {
        setErrors((prev) => ({
          ...prev,
          wallets: "At least one wallet must be provided.",
        }));
        return false;
      }

      for (const wallet of filledWallets) {
        // Check for invalid wallet address format
        if (!/^0x[a-fA-F0-9]{40}$/.test(wallet.address)) {
          setErrors((prev) => ({
            ...prev,
            wallets: "Invalid wallet address format.",
          }));
          return false;
        }

        // Check for duplicate wallet addresses
        if (addressSet.has(wallet.address)) {
          setErrors((prev) => ({
            ...prev,
            wallets: "Wallet addresses must be unique.",
          }));
          return false;
        }
        addressSet.add(wallet.address);
      }

      // Automatically adjust percentage based on the number of filled wallets
      if (filledWallets.length === 1) {
        filledWallets[0].percentage = 100;
      } else {
        for (const wallet of filledWallets) {
          const percentage = Number(wallet.percentage);
          if (percentage <= 0 || percentage > 100) {
            setErrors((prev) => ({
              ...prev,
              wallets:
                "Each wallet's percentage must be greater than 0 and up to 100.",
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
      }

      setErrors((prev) => ({ ...prev, wallets: "" })); // Clear errors
      return true;
    };

    const addWallet = () => {
      setWallets((prevWallets) => [
        ...prevWallets,
        { address: "", percentage: 0 },
      ]);
    };

    useImperativeHandle(ref, () => ({
      validate: () => {
        if (selectedOption === "Auction") {
          return validateStartingBid();
        } else if (selectedOption === "Fixed Fee") {
          return validateFee();
        }
        return true;
      },
      validateWallets,
      getValues: () => ({
        fee,
        feeCurrency,
        startingBid,
        startingBidCurrency,
        wallets,
      }),
    }));

    const handleOptionChange = (option: string) => {
      setSelectedOption(option);

      if (option === "Auction") {
        setFee("");
        setErrors((prev) => ({ ...prev, fee: "" }));
      } else if (option === "Fixed Fee") {
        setStartingBid("");
        setErrors((prev) => ({ ...prev, startingBid: "" }));
      }
    };

    return (
      <div className="flex flex-col w-full lg:w-[679px] h-fit border border-[#01010133] rounded-2xl p-8 gap-8">
        <div className="flex flex-col gap-[14px]">
          {/* <span className="text-20">Auction</span> */}
          <RadioButton
            label="Auction"
            isSelected={selectedOption === "Auction"}
            onClick={() => handleOptionChange("Auction")}
          />
          <div className="flex">
            <div className="w-9"></div>
            <div className="flex flex-col gap-[10x]">
              <div className="flex justify-between gap-3">
                <li className="text-16 " style={{ listStyleType: "none" }}>
                  Starting Bid:
                </li>
                <div className="flex gap-1">
                  <input
                    type="number"
                    className="w-[112px] h-[29px] border rounded-md border-[#01010133] outline-orange-300 indent-3"
                    min="0"
                    step="0.001"
                    value={startingBid}
                    onChange={(e) => setStartingBid(e.target.value)}
                    // onBlur={validateStartingBid}
                  />
                  <select
                    className="text-16 border rounded-md border-[#01010133] h-[29px] outline-orange-300 px-2"
                    value={startingBidCurrency}
                    onChange={(e) => setStartingBidCurrency(e.target.value)}
                  >
                    <option value="ETH">ETH</option>
                    <option value="USD">USDT</option>
                    <option value="GBP">GBP</option>
                    <option value="CAD">CAD</option>
                    <option value="AUD">AUD</option>
                  </select>
                </div>
              </div>
              {errors.startingBid && (
                <p className="text-red-500 text-sm text-end">
                  {errors.startingBid}
                </p>
              )}
            </div>
          </div>

          <RadioButton
            label="Fixed Fee"
            isSelected={selectedOption === "Fixed Fee"}
            onClick={() => handleOptionChange("Fixed Fee")}
          />
          <div className="flex">
            <div className="w-[33px] sm:w-9"></div>
            <div className="flex flex-col gap-[10x]">
              <div className="flex gap-3 sm:gap-[45px]">
                <li className="text-16" style={{ listStyleType: "none" }}>
                  Set fee:
                </li>
                <div className="flex gap-1">
                  <input
                    type="number"
                    className="w-[112px] h-[29px] border rounded-md border-[#01010133] outline-orange-300 indent-3"
                    min="0"
                    step="0.001"
                    value={fee}
                    onChange={(e) => setFee(e.target.value)}
                    // onBlur={validateFee}
                  />
                  <select
                    className="text-16 border rounded-md border-[#01010133] h-[29px] outline-orange-300 px-2"
                    value={feeCurrency}
                    onChange={(e) => setFeeCurrency(e.target.value)}
                  >
                    <option value="ETH">ETH</option>
                    <option value="USD">USD</option>
                    <option value="GBP">GBP</option>
                    <option value="CAD">CAD</option>
                    <option value="AUD">AUD</option>
                  </select>
                </div>
              </div>
              {errors.fee && (
                <p className="text-red-500 text-sm text-end">{errors.fee}</p>
              )}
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
                    // onBlur={validateWallets}
                  />
                </div>
                <div className="flex justify-between items-center gap-2">
                  <span className="text-16">Percentage</span>
                  <div className="flex items-center gap-2">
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
                      // onBlur={validateWallets}
                    />
                    <span className="text-16">%</span>
                  </div>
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
