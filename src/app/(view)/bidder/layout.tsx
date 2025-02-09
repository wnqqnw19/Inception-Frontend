"use client";

import { WagmiProvider, createConfig, http } from "wagmi";
import { mainnet, sepolia, polygon } from "wagmi/chains";
import { coinbaseWallet, walletConnect } from "wagmi/connectors";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

const config = createConfig({
  chains: [mainnet, sepolia, polygon],
  transports: {
    [mainnet.id]: http(),
    [sepolia.id]: http(),
    [polygon.id]: http(),
  },
  connectors: [
    walletConnect({
      projectId: "3314f39613059cb687432d249f1658d2",
      showQrModal: true,
    }),
    coinbaseWallet({ appName: "wagmi" }),
  ],
});

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col w-[100%]">
      {" "}
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          <div className="w-full min-h-[calc(100vh-262px)]">
            {children}
          </div>
        </QueryClientProvider>
      </WagmiProvider>
    </section>
  );
}
