import type { IProvider } from "@web3auth/base";
import { ethers } from "ethers";

import { IWalletProvider } from "./walletProvider";

const ethersWeb3Provider = (provider: IProvider | null): IWalletProvider => {
  const getAddress = async (): Promise<string> => {
    try {
      const ethersProvider = new ethers.BrowserProvider(provider as any);
      const signer = await ethersProvider.getSigner();
      const address = await signer.getAddress();

      return address;
    } catch (error: any) {
      return error.toString();
    }
  };

  return {
    getAddress,
  };
};

export default ethersWeb3Provider;
