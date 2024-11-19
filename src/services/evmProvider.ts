import type { IProvider } from "@web3auth/base";
import { ethers } from "ethers";

import { IWalletProvider } from "./walletProvider";

const ethersWeb3Provider = (provider: IProvider | null): IWalletProvider => {
  const getAddress = async (): Promise<string> => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const ethersProvider = new ethers.BrowserProvider(provider as any);
      const signer = await ethersProvider.getSigner();
      const address = await signer.getAddress();

      console.log("address in evmProvider:", address);

      return address;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.log("Error:", error);
      return error.toString();
    }
  };

  // const getChainId = async (): Promise<string> => {
  //   try {
  //     const ethersProvider = new ethers.BrowserProvider(provider as any);

  //     return (await ethersProvider.getNetwork()).chainId.toString(16);
  //   } catch (error: any) {
  //     return error.toString();
  //   }
  // };

  return {
    getAddress,
    // getChainId,
  };
};

export default ethersWeb3Provider;
