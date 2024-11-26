import type { IProvider } from "@web3auth/base";
import { ethers } from "ethers";

const getAccount = async (provider: IProvider): Promise<string> => {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ethersProvider = new ethers.BrowserProvider(provider as any);
    const signer = await ethersProvider.getSigner();
    const walletAddress = await signer.getAddress();
    
    return walletAddress;
  } catch (error) {
    console.error("Error getting account:", error);
    throw error;
  }
};

export default getAccount;
