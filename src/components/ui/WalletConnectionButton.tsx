"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import WalletIcon from "@/assets/images/bidder/wallet.svg";
import { useAccount, useConnect, useDisconnect } from "wagmi";

interface WalletConnectionButtonProps {
  isNotAllowChat?: boolean;
}

function WalletConnectionButton({
  isNotAllowChat,
}: WalletConnectionButtonProps) {
  const [isLoading, setIsLoading] = useState(true);

  const { isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

//   useEffect(() => {
//     const checkConnection = async () => {
//         setIsLoading(false);
//     }
//   }, [])

  return (
    <>
      {isNotAllowChat ? (
        <>
          {isConnected ? (
            <button
              onClick={disconnect as any}
              className="flex justify-center items-center w-[292px] h-[48px] bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full text-white font-bold text-base leading-[21px]"
            >
              {" "}
              <Image
                src={WalletIcon}
                alt="Wallet"
                className="w-[21px] h-[18px] mr-2"
              />
              DisConnect wallet
            </button>
          ) : (
            <button
              onClick={() => connect({ connector: connectors[2] })}
              className="flex justify-center items-center w-[292px] h-[48px] bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full text-white font-bold text-base leading-[21px]"
            >
              {" "}
              <Image
                src={WalletIcon}
                alt="Wallet"
                className="w-[21px] h-[18px] mr-2"
              />
              Connect wallet
            </button>
          )}
        </>
      ) : (
        <>
          {isConnected ? (
            <button
              onClick={disconnect as any}
              className="flex justify-center items-center absolute z-50 top-[30px] right-[30px] w-[220px] h-[46px] bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full text-white font-bold text-base leading-[21px]"
            >
              {" "}
              <Image
                src={WalletIcon}
                alt="Wallet"
                className="w-[21px] h-[18px] mr-2"
              />
              DisConnect wallet
            </button>
          ) : (
            <button
              onClick={() => connect({ connector: connectors[2] })}
              className="flex justify-center items-center z-50 top-[30px] right-[30px] w-[220px] h-[46px]  bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full text-white font-bold text-base leading-[21px]"
            >
              {" "}
              <Image
                src={WalletIcon}
                alt="Wallet"
                className="w-[21px] h-[18px] mr-2"
              />
              Connect wallet
            </button>
          )}
        </>
      )}
    </>
  );
}

export default WalletConnectionButton;
