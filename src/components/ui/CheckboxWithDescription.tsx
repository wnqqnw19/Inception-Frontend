import Image from "next/image";
import CheckMarkIcon from "@/assets/images/creator/check-mark.svg";

type CheckboxWithDescriptionProps = {
  label: string;
  isChecked: boolean;
  onCheck: () => void;
  name: string;
  value: string;
};

const CheckboxWithDescription = ({
  label,
  isChecked,
  onCheck,
  name,
  value,
}: CheckboxWithDescriptionProps) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-4 items-center">
        <div
          //   className={`flex items-center gap-2 cursor-pointer ${
          //     className || ""
          //   }`}
          onClick={onCheck}
          role="radio"
          aria-checked={isChecked}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === "") onclick;
          }}
        >
          {isChecked ? (
            <Image
              src={CheckMarkIcon}
              alt="Check Mark Icon"
              width={24}
              height={24}
              className="min-w-6"
            />
          ) : (
            <div className="min-w-6 h-6 border-2 border-[#00000050] rounded-full flex items-center justify-center"></div>
          )}
        </div>
        <label className="text-base max-w-[706px]">{label}</label>
      </div>
    </div>
  );
};

export default CheckboxWithDescription;
