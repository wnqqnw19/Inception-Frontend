import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Image from "next/image";
import MdiEye from "@/app/assets/mdi_eye.png";
import BidItem from "@/components/BidItem";
import VideoPalyer from "@/components/VideoPlayer";

import Creator from "@/app/assets/creator.png";
import Bidder from "@/app/assets/bidder.png";

import Chat from "@/components/Chat";

export default function BidderViewpage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="container mx-auto">
        <main className="w-full pl-20 pr-8 pt-8">
          <div className="flex justify-between items-center">
            <p className="text-black text-4xl font-medium leading-[47px]">
              Sailor Twift - New Pop Song
            </p>
            <div className="flex gap-[7px]">
              <div className="flex justify-between items-center pt-[2px] pr-1 pb-[2px] pl-1">
                <Image src={MdiEye} alt="Eye" width={16} height={16} />
                <p className="text-xs leading-[16px] font-semibold">3K+</p>
              </div>
              <div className="bg-[#F70000] border rounded-[100px] w-[70px] h-[30px] text-center">
                <p className="text-white font-medium text-xl leading-[26px]">
                  Live
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-between mt-4">
            <div className="flex flex-col">
              <div className="flex gap-6">
                <VideoPalyer src="#"></VideoPalyer>
                <div className="flex flex-col gap-4">
                  <Image
                    src={Creator}
                    alt="Creator"
                    width={170}
                    height={142}
                    className="rounded-4"
                  />
                  <Image
                    src={Bidder}
                    alt="Creator"
                    width={170}
                    height={142}
                    className="rounded-4"
                  />
                </div>
              </div>

              <div className="flex gap-4 mt-4">
                <BidItem />
                <BidItem />
                <BidItem />
              </div>
            </div>

            <Chat />
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
