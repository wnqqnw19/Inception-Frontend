// import { loginOrRegister } from "@/api/auth";
import { useWeb3Auth } from "@web3auth/modal-react-hooks";
// import { IProvider } from "@web3auth/base";

import { useEffect, useState } from "react";
import { usePlayground } from "@/services/playground";

const AuthButton = () => {
  const { address, chainList } = usePlayground();
  const { userInfo, isConnected, connect, logout } = useWeb3Auth();
  // const [provider, setProvider] = useState<IProvider | null>(null);
  const [addressToShow, setAddressToShow] = useState<string>(address || "");
  // const [chainDetails, setChainDetails] = useState<CustomChainConfig>(chainList[selectedChain]);

  console.log(address);

  useEffect(() => {
    console.log("connected, welcome!");
    try {
      setAddressToShow(address || "");
      console.log("WalletAddress:", addressToShow);
      // setChainDetails(chainList[selectedChain]);
    } catch (error) {
      console.error("Error getting account:", error);
    }
  }, [address]);
  
  return (
    <>
      {isConnected ? (
        <div className="bg-gradient-to-r from-[#F26423] to-[#FEE403] p-px rounded-full">
          <button
            onClick={() => logout()}
            className="bg-black text-white w-[112px] h-[46px] px-[34px] py-[11px] rounded-full text-base leading-6 font-semibold"
          >
            Logout
          </button>
        </div>
      ) : (
        <>
          <div className="bg-gradient-to-r from-[#F26423] to-[#FEE403] p-px rounded-full">
            <button
              onClick={connect}
              className="bg-black text-white w-[112px] h-[46px] px-[34px] py-[11px] rounded-full text-base leading-6 font-semibold"
            >
              Login
            </button>
          </div>
        </>
      )}
    </>
  );
};

export default AuthButton;
