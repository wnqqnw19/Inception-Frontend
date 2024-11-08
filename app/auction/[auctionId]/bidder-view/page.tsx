import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Image from "next/image";
import MdiEye from "@/app/assets/mdi_eye.png";
import BidItem from "@/components/BidItem";

export default function BidderViewpage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="w-full">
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
          <div>
            <BidItem />
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
