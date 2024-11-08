import Image from "next/image";
import DownIcon from "@/app/assets/down.svg";
import KebabMenu from "@/app/assets/kebab.svg";
import CancelBtn from "@/app/assets/cancel.svg";

const Chat = () => {
  return (
    <div className="w-[291px] h-[608px]">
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
      {/* Message Container */}
      <div className="flex-1 overflow-y-auto space-y-2"></div>
    </div>
  );
};

export default Chat;
