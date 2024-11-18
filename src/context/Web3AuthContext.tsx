// 'use client'
// import React, { createContext, useContext, useState } from "react";
// import { Web3Auth } from "@web3auth/modal";
// import { ethers } from "ethers";

// type Web3AuthContextType = {
//   provider: ethers.providers.Web3Provider | null;
//   login: () => Promise<void>;
//   logout: () => Promise<void>;
//   user: string | null;
// };

// const Web3AuthContext = createContext<Web3AuthContextType | undefined>(undefined);

// export const Web3AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [provider, setProvider] = useState<ethers.providers.Web3Provider | null>(null);
//   const [user, setUser] = useState<string | null>(null);

//   const web3auth = new Web3Auth({
//     clientId: "BNdegpOygrEeMylfbcSkc-ham7Yi9g9cP0FzEsrPsWtFowlT-tVCz8iVKz8Uzlfp1n7FZs8-iWZdbqdYBfv_YJA", // Replace with your Web3Auth client ID
//     chainConfig: { chainNamespace: "eip155", chainId: "0x1", rpcTarget: "https://rpc.ankr.com/eth" },
//   });

//   const login = async () => {
//     try {
//       await web3auth.initModal();
//       const connection = await web3auth.connect();
//       const provider = new ethers.providers.Web3Provider(connection);
//       const signer = provider.getSigner();
//       const address = await signer.getAddress();
//       setProvider(provider);
//       setUser(address);
//     } catch (err) {
//       console.error("Login error:", err);
//     }
//   };

//   const logout = async () => {
//     try {
//       await web3auth.logout();
//       setProvider(null);
//       setUser(null);
//     } catch (err) {
//       console.error("Logout error:", err);
//     }
//   };

//   return (
//     <Web3AuthContext.Provider value={{ provider, login, logout, user }}>
//       {children}
//     </Web3AuthContext.Provider>
//   );
// };

// export const useWeb3Auth = () => {
//   const context = useContext(Web3AuthContext);
//   if (!context) {
//     throw new Error("useWeb3Auth must be used within a Web3AuthProvider");
//   }
//   return context;
// };
