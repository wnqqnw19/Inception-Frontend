import Image from "next/image";
import Link from "next/link";
import Logo from "@/assets/images/landing/footer/logo.png";
import TwitterIcon from "@/assets/images/landing/footer/twitter.svg";
import FacebookIcon from "@/assets/images/landing/footer/facebook.svg";
import InstagramIcon from "@/assets/images/landing/footer/instagram.svg";
import TiktokIcon from "@/assets/images/landing/footer/tiktok.svg";
import DiscordIcon from "@/assets/images/landing/footer/discord.svg";

const LandingFooter = () => {
  return (
    <footer className="w-full absolute left-0 bg-[#11110E]">
      <div className="w-full max-w-[1440px] h-full md:h-[425px]  text-white flex flex-col justify-between mx-auto pt-14">
        <div className="flex flex-col md:flex-row justify-around gap-8 px-12">
          <div className="flex flex-1 flex-col w-full md:w-[407px] lg:ml-20 xl:ml-[102px]">
            <Image src={Logo} alt="Logo" width={196} height={47} />
            <p className="mt-4 xl:max-w-md text-[#FAFAFA] text-base leading-6 font-normal">
              Lorem ipsum dolor sit amet consectetur. Odio a magna diam urna eu
              malesuada cras. Tortor sed risus pellentesque non vel. Cras risus
              integer tincidunt iaculis.
            </p>
            <div className="flex space-x-4 mt-12">
              <a
                href="https://x.com/Inception_LIVE"
                aria-label="Twitter"
                className="bg-[#FAFAFA26] p-2 rounded-full flex justify-center items-center"
              >
                {/* Twitter icon */}
                <Image
                  src={TwitterIcon}
                  alt="Twitter Icon"
                  width={20}
                  height={18}
                />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61565823746928"
                aria-label="Facebook"
                className="bg-[#FAFAFA26] p-2 rounded-full flex justify-center items-center"
              >
                {/* Facebook icon */}
                <Image
                  src={FacebookIcon}
                  alt="Twitter Icon"
                  width={19}
                  height={19}
                />
              </a>
              <a
                href="https://www.instagram.com/inceptionlivecom"
                aria-label="Instagram"
                className="bg-[#FAFAFA26] p-2 rounded-full flex justify-center items-center"
              >
                {/* Instagram icon */}
                <Image
                  src={InstagramIcon}
                  alt="Twitter Icon"
                  width={17}
                  height={17}
                />
              </a>
              <a
                href="https://www.tiktok.com/@inceptionlive"
                aria-label="Tiktok"
                className="bg-[#FAFAFA26] p-2 rounded-full flex justify-center items-center"
              >
                {/* Instagram icon */}
                <Image
                  src={TiktokIcon}
                  alt="Toltok Icon"
                  width={17}
                  height={17}
                />
              </a>
              <a
                href="#"
                aria-label="Discord"
                className="bg-[#FAFAFA26] p-2 rounded-full flex justify-center items-center"
              >
                {/* Instagram icon */}
                <Image
                  src={DiscordIcon}
                  alt="Discord Icon"
                  width={17}
                  height={17}
                />
              </a>
            </div>
          </div>

          <div className="flex flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-3 max-w-[500px] gap-5">
              {/* Quick Links */}
              <div className="flex flex-col gap-3 sm:gap-4">
                <h2 className="text-base font-normal leading-6">Quick Links</h2>
                <ul className="text-[#FAFAFA] flex flex-col font-base leading-6 font-normal gap-2 sm:gap-[14px]">
                  <li>
                    <Link href="/" className="hover:text-white">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="hover:text-white">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="/services" className="hover:text-white">
                      Service
                    </Link>
                  </li>
                  <li>
                    <Link href="/story" className="hover:text-white">
                      Our Story
                    </Link>
                  </li>
                  <li>
                    <Link href="/creator" className="hover:text-white">
                      Creators
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Company */}
              <div className="flex flex-col gap-4">
                <h2 className="text-base font-normal leading-6">Company</h2>
                <ul className="flex flex-col gap-2 sm:gap-[14px] font-base leading-6 font-normal text-[#FAFAFA]">
                  <li>
                    <Link href="#" className="hover:text-white">
                      Auction
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-white">
                      Security
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-white">
                      Legal
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Contact Us */}
              <div className="flex flex-col gap-3 sm:gap-4">
                <h2 className="text-base font-normal leading-6">Contact us</h2>
                <ul className="flex flex-col gap-2 sm:gap-[14px] font-base leading-6 font-normal text-[#FAFAFA]">
                  <li>
                    <Link
                      href="mailto:info@inception.com"
                      className="hover:text-white"
                    >
                      info@inception.com
                    </Link>
                  </li>
                  <li>
                    <Link href="tel:+1234567890" className="hover:text-white">
                      +12 345 67890
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center text-base font-normal leading-6 text-[#FAFAFA] mt-8 border-t-[1px] border-[#FAFAFA] py-3">
          &copy; Copyright @Inception2023
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
