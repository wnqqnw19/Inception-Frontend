"use client";

import {
  Web3AuthInnerContext,
  Web3AuthProvider,
} from "@web3auth/modal-react-hooks";
import web3AuthContextConfig from "@/services/web3authContext";
import { WalletServicesProvider } from "@web3auth/wallet-services-plugin-react-hooks";

const Web3AuthProviderContext: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  return (
    <>
      <Web3AuthProvider config={web3AuthContextConfig}>
        <WalletServicesProvider context={Web3AuthInnerContext}>
          {children}
        </WalletServicesProvider>
      </Web3AuthProvider>
    </>
  );
};

export default Web3AuthProviderContext;
