import { useWeb3Auth } from "@web3auth/modal-react-hooks";
import { useEffect } from "react";
import { ethers } from "ethers";
import { loginOrRegister } from "@/api/auth";

const AuthButton = () => {
  const { isConnected, provider, connect, logout } = useWeb3Auth();

  useEffect(() => {
    const fetchAddress = async () => {
      if (provider) {
        try {
          const ethersProvider = new ethers.BrowserProvider(provider as any);
          const signer = await ethersProvider.getSigner();
          const address = await signer.getAddress();
          console.log("Connected Wallet Address:", address);

          if (address) {
            console.log("before user data")

            const userData = await loginOrRegister(address);
            console.log("Wallet address:", userData);
          }
        } catch (error) {
          if (error instanceof Error) {
            console.log("Error fetching wallet address:", error.message);

            if ((error as any).code === 5222) {
              console.error("Invalid session. Clearing session...");
              await logout();
              await connect();
            }
          } else {
            console.error("Unknown error occured:", error);
          }
        }
      }
    };

    fetchAddress();
  }, [provider]);

  return (
    <>
      {isConnected ? (
        // <div className="bg-gradient-to-r from-[#F26423] to-[#FEE403] p-px rounded-full">
        <button
          onClick={() => logout()}
          // className="bg-black text-white w-[112px] h-[46px] px-[34px] py-[11px] rounded-full text-base leading-6 font-semibold"
          className="btn-gradient-border text-white w-[112px] h-[46px] px-[34px] py-[11px] rounded-full text-base leading-6 font-semibold"
        >
          Logout
        </button>
      ) : (
        // </div>
        <>
          {/* <div className="bg-gradient-to-r from-[#F26423] to-[#FEE403] p-px rounded-full"> */}
          <button
            onClick={connect}
            className="btn-gradient-border text-white w-[112px] h-[46px] px-[34px] py-[11px] rounded-full text-base leading-6 font-semibold"
          >
            Login
          </button>
          {/* </div> */}
        </>
      )}
    </>
  );
};

export default AuthButton;
