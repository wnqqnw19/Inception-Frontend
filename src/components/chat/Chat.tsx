"use client";
import Image from "next/image";
import DownIcon from "@/assets/images/bidder/down.svg";
import KebabMenu from "@/assets/images/bidder/kebab.svg";
import CancelBtn from "@/assets/images/bidder/cancel.svg";
import SendIcon from "@/assets/images/bidder/send.svg";
import Avatar from "@/assets/images/bidder/avatar.svg";
import { useMemo, useRef, useState } from "react";

function ChatMessage({
  message,
  isLocal,
}: {
  message: string;
  isLocal: boolean;
}) {
  return (
    <div
      className={`flex gap-2 items-start break-words w-[220px] ${
        isLocal ? "self-end" : ""
      }`}
    >
      {!isLocal && (
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-300 text-black">
          {message[0].toUpperCase()}
        </div>
      )}
      <div className="flex flex-col">
        <span
          className={`font-bold text-sm ${
            isLocal ? "text-blue-700" : "text-gray-700"
          }`}
        >
          {isLocal ? "You" : "User"}
        </span>
        <span className="text-sm text-gray-600">{message}</span>
      </div>
    </div>
  );
}

export function Chat() {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<
    { message: string; isLocal: boolean }[]
  >([]);

  const filteredMessages = useMemo(() => {
    // Remove duplicates if needed
    const uniqueMessages = Array.from(new Set(messages.map((m) => m.message)));
    return uniqueMessages
      .map((msg) => messages.find((m) => m.message === msg))
      .filter(
        (msg): msg is { message: string; isLocal: boolean } => msg !== undefined
      ); // Type guard ensures `msg` is not undefined
  }, [messages]);

  const onSend = () => {
    if (draft.trim()) {
      setMessages([...messages, { message: draft, isLocal: true }]);
      setDraft("");
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDraft(e.target.value);

    // Dynamically adjust height based on content
    if (inputRef.current) {
      inputRef.current.style.height = "40px"; // Reset height
      inputRef.current.style.height = `${inputRef.current.scrollHeight}px`; // Adjust height
    }
  };
  return (
    <div className="w-[343px] sm:w-[291px]">
      {/* Chat Header */}
      <div className="flex justify-between items-center h-[60px] bg-[#A3A3A340] mb-2 px-3 sm:px-5 rounded-tr-[18px] rounded-tl-[18px]">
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
      <div className="flex justify-center h-[296px] sm:h-[522px] mt-3">
        <div className="flex flex-col gap-5 sm:gap-[20px] px-2 w-[343px] ">
          {/* Message Container */}
          <div className="flex flex-col justify-end overflow-y-auto space-y-2 w-full h-[296px] sm:h-[444px]">
            {filteredMessages.map((msg, index) => (
              <ChatMessage
                key={index}
                message={msg.message}
                isLocal={msg.isLocal}
              />
            ))}
          </div>
          {/* Message Input */}
          <div className="flex items-center p-2 border-t">
            <div className="relative flex justify-center w-full items-center rounded-full bg-gradient-to-r from-[#F26423] to-[#FEE403] p-px">
              <input
                type="text"
                className="pl-9 w-full sm:w-[265px] h-[40px] rounded-full placeholder:pl-5 focus: outline-none"
                placeholder=""
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyUp={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    onSend();
                  }
                }}
              />
              {/* <textarea
                ref={inputRef}
                className="pl-9 w-full sm:w-[265px] h-[40px] max-h-[120px] overflow-y-auto resize-none rounded-full placeholder:pl-5 focus:outline-none"
                placeholder="Say something..."
                value={draft}
                onChange={handleInputChange}
                onKeyUp={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    onSend();
                  }
                }}
              /> */}
              <Image
                src={Avatar}
                alt="Avatar"
                width={24}
                height={24}
                className="absolute top-1/2 left-2 -translate-y-1/2"
              />
              <button
                onClick={onSend}
                disabled={!draft.trim().length}
                className="absolute top-1/2 right-[1px] -translate-y-1/2 cursor-pointer w-[40px] h-[30px] bg-white pl-[5px] rounded-[13px]"
              >
                <Image src={SendIcon} alt="Send Icon" width={21} height={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
