import { useWeb3Auth } from "@web3auth/modal-react-hooks";

const AuthButton = () => {
  const { isConnected, connect, logout } = useWeb3Auth();

//   if (isConnected) {
//     return null;
//   }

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
