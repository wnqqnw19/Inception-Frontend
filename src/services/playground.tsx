import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useWeb3Auth } from "@web3auth/modal-react-hooks";
import { getWalletProvider, IWalletProvider } from "./walletProvider";
import { ADAPTER_STATUS, IProvider, } from "@web3auth/base";
// import { chain } from "../config/chainConfig";

export interface IPlaygroundContext {
  walletProvider: IWalletProvider | null;
  isLoading: boolean;
  // chainId: string;
  address: string | null; // Address should allow null for initial state
  // chainList: { [key: string]: CustomChainConfig };
  getAddress: () => Promise<string>;
  // getChainId: () => Promise<string>;
}

export const PlaygroundContext = createContext<IPlaygroundContext>({
  walletProvider: null,
  isLoading: false,
  address: null,
  // chainId: "",
  // chainList: chain,
  getAddress: async () => "",
  // getChainId: async () => "",
});

interface IPlaygroundProps {
  children?: ReactNode;
}

export function usePlayground(): IPlaygroundContext {
  const context = useContext(PlaygroundContext);
  if (!context) {
    throw new Error("usePlayground must be used within a PlaygroundProvider");
  }
  return context;
}

export const Playground = ({ children }: IPlaygroundProps) => {
  const { status, provider, web3Auth, connect } = useWeb3Auth();
  const [walletProvider, setWalletProvider] = useState<IWalletProvider | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  // const [chainList, setChainDetails] = useState(chain);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  // const [chainId, setChainId] = useState<any>(null);

  const setNewWalletProvider = useCallback(
    async (web3authProvider: IProvider) => {
      // const newWalletProvider = getWalletProvider(web3authProvider);
      // setWalletProvider(newWalletProvider);
      setWalletProvider(getWalletProvider(web3authProvider));
      setAddress(await walletProvider?.getAddress());
      // const address = await newWalletProvider.getAddress();
      // setAddress(address);
      // const chainId = await walletProvider?.getChainId();
      // setChainId(chainId);
    },
    [address]
  );

  useEffect(() => {
    if (status === ADAPTER_STATUS.READY) {
      connect();
    } else if (status === ADAPTER_STATUS.CONNECTED && provider) {
      setNewWalletProvider(provider);
    }
  }, [status, provider, connect, setNewWalletProvider]);

  const getAddress = async () => {
    if (!web3Auth || !walletProvider) {
      console.log("web3Auth or walletProvider not initialized yet");
      return "";
    }

    try {
      console.log("getaddress.....");
      console.log(address);
      setIsLoading(true);
      const updatedAddress = await walletProvider.getAddress();
      setAddress(updatedAddress);
      console.log("Fetched Address:", updatedAddress);
      return updatedAddress;
    } catch (error) {
      console.log("Error fetching address:", error);
      return "";
    } finally {
      setIsLoading(false);
    }
  };

  // const getChainId = async () => {
  //   if (!web3Auth) {
  //     uiConsole("web3Auth not initialized yet");
  //     return "";
  //   }

  //   await walletProvider.getChainId();
  // };

  const contextProvider: IPlaygroundContext = {
    walletProvider,
    isLoading,
    address,
    // chainList,
    getAddress,
    // getChainId,
  };

  return (
    <PlaygroundContext.Provider value={contextProvider}>
      {children}
    </PlaygroundContext.Provider>
  );
};
