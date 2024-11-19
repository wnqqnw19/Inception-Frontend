import type { IProvider } from "@web3auth/base";
import { ethers } from "ethers";

const getAccount = async (provider: IProvider): Promise<string> => {
  try {
    const ethersProvider = new ethers.BrowserProvider(provider);
    const signer = await ethersProvider.getSigner();

    const address = await signer.getAddress();

    console.log(address);

    return address;
  } catch (error) {
    console.error("Error getting account:", error);
    throw error;
  }
};

export default getAccount;
