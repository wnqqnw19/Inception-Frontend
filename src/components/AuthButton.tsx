// import { loginOrRegister } from "@/api/auth";
import { useWeb3Auth } from "@web3auth/modal-react-hooks";
import { IProvider } from "@web3auth/base";

import { useEffect, useState } from "react";
import getAccount from "@/api/wallet";

const AuthButton = () => {
  const { userInfo, isConnected, connect, logout } = useWeb3Auth();
  const [provider, setProvider] = useState<IProvider | null>(null);
  const [address, setAddress] = useState<string | null>(null);

  useEffect(() => {
    console.log('in useeffect')
    console.log(userInfo)
    const fetchAccount = async () => {
      if (isConnected && provider) {
        try {
          const userAddress = await getAccount(provider);
          setAddress(userAddress);
          console.log(userAddress);
          console.log(userInfo);
        } catch (error) {
          console.error("Error getting account:", error);
        }
      }
    };

    fetchAccount();
  }, [isConnected, provider, userInfo]);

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
