import { AuthAdapter, MFA_LEVELS } from "@web3auth/auth-adapter";
import { UX_MODE, WEB3AUTH_NETWORK } from "@web3auth/base";
import { getDefaultExternalAdapters } from "@web3auth/default-evm-adapter";
import { EthereumPrivateKeyProvider } from "@web3auth/ethereum-provider";
import { Web3AuthOptions } from "@web3auth/modal";
import {
  BUTTON_POSITION,
  CONFIRMATION_STRATEGY,
  WalletServicesPlugin,
} from "@web3auth/wallet-services-plugin";

import { chain } from "@/config/chainConfig";

const clientId =
  "BNdegpOygrEeMylfbcSkc-ham7Yi9g9cP0FzEsrPsWtFowlT-tVCz8iVKz8Uzlfp1n7FZs8-iWZdbqdYBfv_YJA";

const privateKeyProvider = new EthereumPrivateKeyProvider({
  config: {
    // chainConfig: chain.ethereum,
    chainConfig: chain.arbi_sepolia,  // arbitrum testnet
  },
});

const web3AuthOptions: Web3AuthOptions = {
  // chainConfig: chain.ethereum,
  chainConfig: chain.arbi_sepolia,   // arbitrum testnet
  clientId,
  web3AuthNetwork: WEB3AUTH_NETWORK.SAPPHIRE_DEVNET,
  // web3AuthNetwork: WEB3AUTH_NETWORK.SAPPHIRE_MAINNET,
  privateKeyProvider,
};

const authAdapter = new AuthAdapter({
  loginSettings: {
    mfaLevel: MFA_LEVELS.OPTIONAL,
  },
  adapterSettings: {
    uxMode: UX_MODE.REDIRECT, // "redirect" | "popup"
  },
});

const walletServicesPlugin = new WalletServicesPlugin({
  wsEmbedOpts: {},
  walletInitOptions: {
    whiteLabel: {
      showWidgetButton: true,
      buttonPosition: BUTTON_POSITION.BOTTOM_RIGHT,
      logoDark: "http://localhost:3000/dark-logo.svg", // Replace with actual dark logo URL
      logoLight: "http://localhost:3000/light-logo.svg", // Replace with actual light logo URL
    },
    confirmationStrategy: CONFIRMATION_STRATEGY.MODAL,
  },
});

const adapters = await getDefaultExternalAdapters({ options: web3AuthOptions });

const web3AuthContextConfig = {
  web3AuthOptions,
  adapters: [authAdapter, ...adapters],
  plugins: [walletServicesPlugin],
};

export default web3AuthContextConfig;
