"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "@/assets/images/landing/logo.svg";
import MenuOpenIcon from "@/assets/images/landing/menu-open.svg";
import MenuCloseIcon from "@/assets/images/landing/menu-close.svg";
import AuthButton from "../ui/AuthButton";

type HeaderProps = {
  isLoggIn: boolean;
};

const Header: React.FC<HeaderProps> = ({ isLoggIn }) => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isBlackBg = useMemo(() => {
    return !(pathname.includes("/about") || pathname.includes("/service"));
  }, [pathname]);

  return (
    <header
      className={`flex justify-center items-center z-50 fixed top-0 w-full ${
        isBlackBg ? "bg-black" : "backdrop-blur bg-black/20"
      }`}
    >
      <div
        className={`flex items-center w-full xl:w-[1440px] max-w-[1440px] mx-auto h-[70px] sm:h-[100px] z-30 px-10 xl:px-[136px] ${
          isLoggIn ? "justify-center" : "justify-between"
        }`}
      >
        {isLoggIn && (
          <>
            <Image
              src={Logo}
              alt="Logo"
              className="w-[137px] sm:w-[209px] h-[35px] sm:h-[53px]"
            />
            <div className="hidden md:flex">
              {" "}
              <nav className="flex items-center sm:space-x-3 lg:space-x-6 xl:space-x-12">
                <Link
                  href="/bidder/auction"
                  className="text-base leading-6 font-normal text-white"
                >
                  Browse Auction
                </Link>
              </nav>
            </div>
          </>
        )}
        {!isLoggIn && (
          <>
            {" "}
            <Image src={Logo} alt="Logo" width={162} height={39} />
            <div className="hidden md:flex">
              {" "}
              <nav className="flex items-center sm:space-x-3 lg:space-x-6 xl:space-x-12">
                <Link
                  href="/"
                  className="text-base leading-6 font-normal text-white"
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className="text-base leading-6 font-normal text-white"
                >
                  About us
                </Link>
                <Link
                  href="/services"
                  className="text-base leading-6 font-normal text-white"
                >
                  Services
                </Link>
                <Link
                  href="/faq"
                  className="text-base leading-6 font-normal text-white"
                >
                  FAQ
                </Link>
              </nav>
            </div>
            <div className="hidden md:flex gap-1 lg:gap-4">
              <button className="text-white w-[112px] h-[46px] px-3 py-[11px] rounded-full text-base leading-6 font-semibold">
                Contact Us
              </button>
              <AuthButton />
            </div>
            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="focus:outline-none"
              >
                {isMobileMenuOpen ? (
                  <Image
                    src={MenuCloseIcon}
                    alt="Menu Open"
                    width={25}
                    height={25}
                    className="bg-black text-white"
                  />
                ) : (
                  <Image
                    src={MenuOpenIcon}
                    alt="Menu Open"
                    width={25}
                    height={25}
                    className="bg-black text-white"
                  />
                )}
              </button>
            </div>
          </>
        )}
      </div>
      {/* Mobile Navigation */}
      {!isLoggIn && isMobileMenuOpen && (
        <nav
          className={`md:hidden bg-black text-white flex flex-col items-center space-y-4 py-4 w-full absolute top-[70px] right-0 ${
            isBlackBg ? "bg-black" : "backdrop-blur bg-black/40"
          }`}
        >
          <Link
            href="/"
            className="text-base leading-6 font-normal"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-base leading-6 font-normal"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            About us
          </Link>
          <Link
            href="/services"
            className="text-base leading-6 font-normal"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Services
          </Link>
          <Link
            href="/faq"
            className="text-base leading-6 font-normal"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            FAQ
          </Link>
          <button
            className="text-white w-full sm:w-[112px] h-[46px] px-[34px] py-[11px] rounded-full text-base leading-6 font-semibold"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Contact Us
          </button>
          <AuthButton />
        </nav>
      )}
    </header>
  );
};

export default Header;
