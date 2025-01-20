import axios from "axios";
import { useWeb3Auth } from "@web3auth/modal-react-hooks";
import { useContext, useEffect, useState } from "react";
import { ethers } from "ethers";
import { loginOrRegister, getUserStatus } from "@/api/auth";
import { UserContext } from "@/context/UserProviderContext";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import {
  setLoading,
  setLoggedIn,
  setUserStatus,
} from "@/redux/slices/authSlice";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const AuthButton = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { isConnected, provider, connect, logout, userInfo } = useWeb3Auth();
  const { user, setUser } = useContext(UserContext);
  const [isLogin, setIsLogin] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const name = userInfo?.name ?? "";
  const email = userInfo?.email ?? "";
  const idToken = userInfo?.idToken ?? "";
  const profileImage = userInfo?.profileImage ?? "";
  const verifierId = userInfo?.verifierId ?? "";

  useEffect(() => {
    const initializeSession = async () => {
      if (isConnected && provider && !initialized) {
        try {
          const ethersProvider = new ethers.BrowserProvider(provider as any);
          const signer = await ethersProvider.getSigner();
          const walletAddress = await signer.getAddress();
          const user: any = await getUserStatus(walletAddress);

          if (user?.isRegisteredUser) {
            localStorage.setItem("walletAddress", walletAddress);
            localStorage.setItem("token", user.token);
            localStorage.setItem("userId", user.userId);
            dispatch(setLoggedIn(true));
            dispatch(
              setUserStatus({
                isExistingUser: true,
              })
            );
            setInitialized(true);
            setIsLogin(true);
            router.push("/auction/create");
          } else {
            const {
              data: { nonce },
            } = await axios.post(
              `${API_BASE_URL}/auth/request-nonce`,
              {
                walletAddress,
              },
              { headers: { "ngrok-skip-browser-warning": "69420" } }
            );

            const signature = await signer.signMessage(
              `Sign this message to login: ${nonce}`
            );

            const {
              data: { token, user },
            } = await axios.post(
              `${API_BASE_URL}/auth/verify-signature`,
              {
                walletAddress,
                signature,
              },
              { headers: { "ngrok-skip-browser-warning": "69420" } }
            );

            dispatch(setLoading(true));
            setUser(user);

            localStorage.setItem("token", token);
            localStorage.setItem("username", name);
            localStorage.setItem("walletAddress", walletAddress);
            
            const userStatus = await loginOrRegister({
              name,
              email,
              idToken: userInfo?.idToken || token,
              profileImage,
              verifierId,
              walletAddress,
            });
            
            localStorage.setItem("userId", userStatus.userId);

            if (userStatus.isLoggedIn) {
              dispatch(setLoggedIn(true));
            }

            dispatch(
              setUserStatus({
                isExistingUser: userStatus.isExistingUser,
              })
            );
            setIsLogin(true);

            router.push("/auth/signup_type");
            dispatch(setLoading(false));
            setInitialized(true);
          }
        } catch (error) {
          console.error("Error initializing session:", error);

          if ((error as any).code === 5222) {
            console.error("Invalid session. Clearing session...");
            await logout();
            await connect();
          }
        }
      }
    };

    initializeSession();
  }, [isConnected, provider, initialized, userInfo]);

  const handleLogin = async () => {
    await connect();
  };

  const handleLogOut = async () => {
    await logout();
    setInitialized(false);
    setIsLogin(false);
    dispatch(setLoggedIn(false));
    dispatch(
      setUserStatus({
        isExistingUser: false,
      })
    );
    localStorage.clear();
  };

  return (
    <>
      {isLogin ? (
        <button
          onClick={handleLogOut}
          className="btn-gradient-border text-white w-[112px] h-[46px] px-[34px] py-[11px] rounded-full text-base leading-6 font-semibold"
        >
          Logout
        </button>
      ) : (
        <button
          onClick={handleLogin}
          className="btn-gradient-border text-white w-[112px] h-[46px] px-[34px] py-[11px] rounded-full text-base leading-6 font-semibold"
        >
          Login
        </button>
      )}
    </>
  );
};

export default AuthButton;
