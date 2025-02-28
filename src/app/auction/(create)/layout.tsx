"use client";

import Image from "next/image";
import QuestionMark from "@/assets/images/creator/question-mark.svg";
import Logo from "@/assets/images/landing/logo.svg";
import LogoRound from "@/assets/images/creator/logoRound.svg";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AuctionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <section className="relative mt-[70px] sm:mt-[100px] w-full">
      <Image
        src={LogoRound}
        alt="Logo Icon"
        className="w-[450px] sm:w-[530px] md:w-[580px] lg:w-[630px] h-[450px] sm:h-[530px] md:h-[580px] lg:h-[630px] opacity-[6%] fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0"
      />
      <header className="flex justify-center items-center z-50 fixed top-0 w-full bg-black">
        <div className="flex items-center gap-5 w-full xl:w-[1440px] max-w-[1440px] mx-auto h-[70px] sm:h-[100px] z-0 px-10 xl:px-[136px] justify-center relative">
          <div className="w-1/2 flex justify-end">
            <Image
              src={Logo}
              alt="Logo"
              className="w-[137px] sm:w-[209px] h-[35px] sm:h-[53px]"
            />
          </div>
          <div className="hidden md:flex w-1/2 flex justify-end">
            <nav className="flex items-center sm:space-x-3 lg:space-x-6 xl:space-x-12">
              {pathname !== "/bidder/auction" && (
                <Link
                  href="/bidder/auction"
                  className="w-[120px] text-base leading-6 font-normal text-white hover:font-medium hover:text-yellow-500 transition duration-200"
                >
                  Browse Auction
                </Link>
              )}

              {pathname !== "/auction/create" && (
                <Link
                  href="/auction/create"
                  className="w-[120px] text-base leading-6 font-normal text-white hover:font-medium hover:text-yellow-500 transition duration-200"
                >
                  Create Auction
                </Link>
              )}
            </nav>
          </div>
        </div>
      </header>

      <div className="fixed bottom-1/4 md:bottom-15 lg:bottom-[130px] right-6 sm:right-14 xl:right-2 2xl:right-14 bg-black w-[50px] sm:w-[64px] h-[50px] sm:h-[64px] rounded-full flex justify-center items-center z-50">
        <Image
          src={QuestionMark}
          alt="Question Mark"
          className="w-[30px] sm:w-[34px] h-[30px] sm:h-[34px]"
        />
      </div>
      {children}
    </section>
  );
}
