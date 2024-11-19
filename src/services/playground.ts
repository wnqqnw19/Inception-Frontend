import { useWeb3Auth } from "@web3auth/modal-react-hooks";
import {
  createContext,
  ReactNode,
  useContext,
  useState,
} from "react";

import { IWalletProvider } from "./walletProvider";

export interface IPlaygroundContext {
  walletProvider: IWalletProvider | null;
  isLoading: boolean;
  address: string | null; // Address should allow null for initial state
  playgroundConsole: string;
  getAddress: () => Promise<string>;
}

export const PlaygroundContext = createContext<IPlaygroundContext | null>(null); // Context can initially be null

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
  const [walletProvider, setWalletProvider] = useState<IWalletProvider | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [playgroundConsole, setPlaygroundConsole] = useState<string>("");

  const { web3Auth, provider } = useWeb3Auth();

  // Set walletProvider if not already set
  if (provider && !walletProvider) {
    setWalletProvider(provider as IWalletProvider); // Ensure provider matches IWalletProvider
  }

  const uiConsole = (...args: unknown[]) => {
    setPlaygroundConsole(
      `${JSON.stringify(args || {}, null, 2)}\n\n\n\n${playgroundConsole}`
    );
    console.log(...args);
  };

  const getAddress = async () => {
    if (!web3Auth || !walletProvider) {
      uiConsole("web3Auth or walletProvider not initialized yet");
      return "";
    }

    try {
      setIsLoading(true);
      const updatedAddress = await walletProvider.getAddress();
      setAddress(updatedAddress);
      uiConsole("Fetched Address:", updatedAddress);
      return updatedAddress;
    } catch (error) {
      uiConsole("Error fetching address:", error);
      return "";
    } finally {
      setIsLoading(false);
    }
  };

  const contextProvider: IPlaygroundContext = {
    walletProvider,
    isLoading,
    address,
    playgroundConsole,
    getAddress,
  };

  return (
    <PlaygroundContext.Provider value={contextProvider}>
      {children}
    </PlaygroundContext.Provider>
  );
};
