import React from "react";
import Image from "next/image";
import toast, { Toast } from "react-hot-toast";
import ExclamationMark from "@/assets/images/exclamation.png";

interface CustomToastProps {
  t: Toast;
  message: string;
}

const CustomToast: React.FC<CustomToastProps> = ({ t, message }) => {
  return (
    <div
      className={`${
        t.visible ? "animate-enter" : "animate-leave"
      } max-w-md w-[400px] bg-white shadow-lg rounded-lg pointer-events-auto flex ring-1 ring-black ring-opacity-5`}
    >
      <div className="flex-1 w-0 p-4">
        <div className="flex items-center">
          <div className="flex-shrink-0 pt-0.5">
            <Image
              height={35}
              width={35}
              className="rounded-full"
              src={ExclamationMark}
              alt="Exclamation Mark"
            />
          </div>
          <div className="ml-3 flex">
            <p className="mt-1 text-base text-gray-500">{message}</p>
          </div>
        </div>
      </div>
      <div className="flex border-l border-gray-200">
        <button
          onClick={() => toast.dismiss(t.id)}
          className="w-full border border-transparent rounded-none rounded-r-lg p-4 flex items-center justify-center text-sm font-medium text-gray-600 hover:text-blue-500 focus:outline-none"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default CustomToast;
