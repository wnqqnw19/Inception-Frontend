import Image from "next/image";
import DownIcon from "@/app/assets/images/bidder/down.svg";
import KebabMenu from "@/app/assets/images/bidder/kebab.svg";
import CancelBtn from "@/app/assets/images/bidder/cancel.svg";
import SendIcon from "@/app/assets/images/bidder/send.svg";
import Avartar from "@/app/assets/images/bidder/avatar.svg";

const Chat = () => {
  return (
    <div className="w-[291px] h-[585px]">
      {/* Chat Header */}
      <div className="flex justify-between items-center h-[60px] bg-[#A3A3A340] mb-2 px-5 rounded-tr-[18px] rounded-tl-[18px]">
        <div className="flex gap-2">
          <p className="text-base font-medium leading-[21px] text-black">
            Top chat
          </p>
          <button>
            <Image src={DownIcon} alt="Down Icon" width={13} height={8} />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button>
            <Image src={CancelBtn} alt="Cancel Button" width={24} height={24} />
          </button>
          <button>
            <Image src={KebabMenu} alt="Abre Button" width={24} height={24} />
          </button>
        </div>
      </div>
      {/* Chat Body */}
      <div className="flex justify-center">
        <div className="px-2">
          {/* Message Container */}
          <div className="flex-1 overflow-y-auto space-y-2 w-[265px] h-[370px]"></div>
          {/* Message Input */}
          <div className="flex items-center p-2 border-t mt-[60px]">
            <div className="relative flex justify-center items-center rounded-full bg-gradient-to-r from-[#F26423] to-[#FEE403] w-[267px] h-[42px]">
              <input
                type="text"
                placeholder="please chat..."
                className="px-5 w-[265px] h-[40px] rounded-full placeholder:pl-5"
              />
              <Image
                src={Avartar}
                alt="Avartar"
                width={24}
                height={24}
                className="absolute top-1/2 left-2 -translate-y-1/2"
              />
              <button className="">
                {" "}
                <Image
                  src={SendIcon}
                  alt="Send Icon"
                  width={21}
                  height={20}
                  className="absolute top-1/2 right-4 -translate-y-1/2"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
