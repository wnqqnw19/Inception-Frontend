import { CONTRACT_ABI } from "@/utils/inceptioContractABI";
import { ethers } from "ethers";

const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "";

export const getContract = (provider: ethers.BrowserProvider) => {
  return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
};

export const getSigner = (provider: ethers.BrowserProvider) => {
  return provider.getSigner();
};

export const connectWallet = async () => {
  if (!window.ethereum) {
    throw new Error("MetaMask is not installed");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  const accounts = await provider.send("eth_requestAccounts", []);
  return { provider, account: accounts[0] };
};
