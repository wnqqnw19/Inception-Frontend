import { useWeb3Auth } from "@web3auth/modal-react-hooks";
import { useContext, useEffect } from "react";
import { ethers } from "ethers";
import { loginOrRegister } from "@/api/auth";
import axios from "axios";
import { UserContext } from "@/context/UserProviderContext";

const AuthButton = () => {
  const { isConnected, provider, connect, logout, userInfo } = useWeb3Auth();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { user, setUser } = useContext(UserContext);

  const name = userInfo?.name ?? ""; 
  const email = userInfo?.email ?? "";
  const idToken = userInfo?.idToken ?? "";
  const profileImage = userInfo?.profileImage ?? "";
  const verifierId = userInfo?.verifierId ?? "";

  useEffect(() => {
    const fetchAddress = async () => {
      if (provider) {
        try {
          console.log(userInfo);
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const ethersProvider = new ethers.BrowserProvider(provider as any);
          const signer = await ethersProvider.getSigner();
          const walletAddress = await signer.getAddress();

          if (walletAddress) {
            const userData = await loginOrRegister({
              name,
              email,
              idToken,
              profileImage,
              verifierId,
              walletAddress,
            });

            const {
              data: { nonce },
            } = await axios.post(
              "http://127.0.0.1:5000/api/auth/request-nonce",
              { walletAddress }
            );

            const signature = await signer.signMessage(
              `Sign this message to login: ${nonce}`
            );

            const {
              data: { token, user },
            } = await axios.post(
              "http://127.0.0.1:5000/api/auth/verify-signature",
              {
                walletAddress,
                signature,
              }
            );
            setUser(user);
            localStorage.setItem("token", token);
            alert("Login Successfully!");
          }
        } catch (error) {
          if (error instanceof Error) {
            console.log("Error fetching wallet address:", error.message);

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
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
