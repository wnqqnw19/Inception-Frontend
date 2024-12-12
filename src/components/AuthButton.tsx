import axios from "axios";
import { useWeb3Auth } from "@web3auth/modal-react-hooks";
import { useContext, useEffect, useState } from "react";
import { ethers } from "ethers";
import { loginOrRegister } from "@/api/auth";
import { UserContext } from "@/context/UserProviderContext";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import {
  setLoading,
  setLoggedIn,
  setUserStatus,
} from "@/redux/slices/authSlice";
const API_BASE_URL = "http://127.0.0.1:5000/api/auth";

const AuthButton = () => {
  const dispatch = useDispatch();

  const { isConnected, provider, connect, logout, userInfo } = useWeb3Auth();
  const { user, setUser } = useContext(UserContext);
  const router = useRouter();

  const name = userInfo?.name ?? "";
  const email = userInfo?.email ?? "";
  const idToken = userInfo?.idToken ?? "";
  const profileImage = userInfo?.profileImage ?? "";
  const verifierId = userInfo?.verifierId ?? "";

  // useEffect(() => {
  //   isConnected && dispatch(setLoading(true))
  // }, [isConnected])

  useEffect(() => {
    const fetchAddress = async () => {
      if (provider) {
        dispatch(setLoading(true));
        try {
          const ethersProvider = new ethers.BrowserProvider(provider as any);
          const signer = await ethersProvider.getSigner();
          const walletAddress = await signer.getAddress();

          localStorage.setItem("walletAddress", walletAddress);
          if (walletAddress) {
            const {
              data: { nonce },
            } = await axios.post(`${API_BASE_URL}/request-nonce`, {
              walletAddress,
            });

            const signature = await signer.signMessage(
              `Sign this message to login: ${nonce}`
            );

            const {
              data: { token, user },
            } = await axios.post(`${API_BASE_URL}/verify-signature`, {
              walletAddress,
              signature,
            });
            setUser(user);
            localStorage.setItem("token", token);

            const userStatus = await loginOrRegister({
              name,
              email,
              idToken,
              profileImage,
              verifierId,
              walletAddress,
            });

              if (userStatus.isLoggedIn) {
              dispatch(setLoggedIn(true));
            }

            dispatch(
              setUserStatus({
                isExistingUser: userStatus.isExistingUser,
                role: userStatus.role,
              })
            );

            dispatch(setLoading(false));
            router.push("/auction/user");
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
  }, [provider, userInfo]);

  return (
    <>
      {isConnected ? (
        // {isLogin ? (
        <button
          onClick={() => logout()}
          // onClick={handleClickLogout}
          className="btn-gradient-border text-white w-[112px] h-[46px] px-[34px] py-[11px] rounded-full text-base leading-6 font-semibold"
        >
          Logout
        </button>
      ) : (
        <>
          <button
            onClick={connect}
            // onClick={handleClickLogin}
            className="btn-gradient-border text-white w-[112px] h-[46px] px-[34px] py-[11px] rounded-full text-base leading-6 font-semibold"
          >
            Login
          </button>
        </>
      )}

      {/* {isVisibleLoginModal && <LoginModal />} */}
    </>
  );
};

export default AuthButton;
