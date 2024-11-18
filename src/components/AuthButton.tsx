import { useEffect, useState } from "react";
import { Web3Auth, Web3AuthOptions } from "@web3auth/modal";
import { AuthAdapter } from "@web3auth/auth-adapter";
import { EthereumPrivateKeyProvider } from "@web3auth/ethereum-provider";
import { CHAIN_NAMESPACES, IProvider, WEB3AUTH_NETWORK } from "@web3auth/base";

export const AuthButton = () => {
  const [provider, setProvider] = useState<IProvider | null>(null);
  const [loggedIn, setLoggedIn] = useState(false);
  const [web3auth, setWeb3auth] = useState<Web3Auth | null>(null);

  const clientId =
    "BNdegpOygrEeMylfbcSkc-ham7Yi9g9cP0FzEsrPsWtFowlT-tVCz8iVKz8Uzlfp1n7FZs8-iWZdbqdYBfv_YJA";

  const chainConfig = {
    chainNamespace: CHAIN_NAMESPACES.EIP155,
    chainId: "0xaa36a7",
    rpcTarget: "https://rpc.ankr.com/eth_sepolia",
    displayName: "Ethereum Sepolia Testnet",
    blockExplorerUrl: "https://sepolia.etherscan.io",
    ticker: "ETH",
    tickerName: "Ethereum",
    logo: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
  };

  const web3AuthOptions: Web3AuthOptions = {
    clientId,
    web3AuthNetwork: WEB3AUTH_NETWORK.SAPPHIRE_DEVNET,
    privateKeyProvider: new EthereumPrivateKeyProvider({
      config: { chainConfig },
    }),
  };

  useEffect(() => {
    const initWeb3Auth = async () => {
      try {
        const web3AuthInstance = new Web3Auth(web3AuthOptions);

        // Configure the auth adapter
        const authAdapter = new AuthAdapter({
          adapterSettings: {
            loginConfig: {
              email_passwordless: {
                verifier: "email-pwdless-verifier",
                typeOfLogin: "email_passwordless",
                clientId,
              },
            },
          },
        });

        web3AuthInstance.configureAdapter(authAdapter);

        await web3AuthInstance.initModal();

        if (web3AuthInstance.connected) {
          setProvider(web3AuthInstance.provider);
          setLoggedIn(true);
        }

        setWeb3auth(web3AuthInstance);
      } catch (error) {
        console.error("Web3Auth initialization failed:", error);
      }
    };

    initWeb3Auth();
  }, []);

  const login = async () => {
    if (!web3auth) {
      console.error("Web3Auth is not initialized yet");
      return;
    }

    try {
      const web3authProvider = await web3auth.connect();
      setProvider(web3authProvider);
      setLoggedIn(true);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <div>
      {loggedIn ? (
        <>
          {" "}
          <div className="bg-gradient-to-r from-[#F26423] to-[#FEE403] p-px rounded-full">
            <button
              onClick={login}
              className="bg-black text-white w-[112px] h-[46px] px-[34px] py-[11px] rounded-full text-base leading-6 font-semibold"
            >
              Logout
            </button>
          </div>
        </>
      ) : (
        <div className="bg-gradient-to-r from-[#F26423] to-[#FEE403] p-px rounded-full">
          <button
            onClick={login}
            className="bg-black text-white w-[112px] h-[46px] px-[34px] py-[11px] rounded-full text-base leading-6 font-semibold"
          >
            Login
          </button>
        </div>
      )}
    </div>
  );
};
