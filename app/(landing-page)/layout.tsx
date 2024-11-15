import type { Metadata } from "next";
import "../globals.css";
import { DM_Sans, Inter } from "next/font/google";
import LandingFooter from "@/components/footer/LandingFooter";
import Header from "@/components/header/Header";

const DMSans = DM_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});
const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter",
});

// const geistSans = localFont({
//   src: "./fonts/GeistVF.woff",
//   variable: "--font-geist-sans",
//   weight: "100 900",
// });
// const geistMono = localFont({
//   src: "./fonts/GeistMonoVF.woff",
//   variable: "--font-geist-mono",
//   weight: "100 900",
// });

export const metadata: Metadata = {
  title: "Inception",
  description: "Created by Adam",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${DMSans.className} ${inter.variable} antialiased bg-[#f6f7f7]`}
      >
        <Header isLoggIn={false}/>
        {children}
        <LandingFooter />
      </body>
    </html>
  );
}
