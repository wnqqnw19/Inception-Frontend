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

const AuthButton = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { isConnected, provider, connect, logout, userInfo } = useWeb3Auth();
  const { setUser } = useContext(UserContext);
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

          if (!user?.isExistingUser) {
            dispatch(setLoading(true));
            setUser(user);

            const userStatus = await loginOrRegister({
              name,
              email,
              idToken: idToken || "",
              profileImage,
              verifierId,
              walletAddress,
            });

            console.log("User Status", userStatus);
            console.log("User Token:", userStatus.token);

            localStorage.setItem("token", `${userStatus.token}`);
            localStorage.setItem("username", name);
            localStorage.setItem("walletAddress", walletAddress);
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

          if (user?.isRegisteredUser) {
            localStorage.setItem("walletAddress", walletAddress);
            console.log("user token from isRegisterUser", user.token);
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
