import Image from "next/image";
import CheckMarkIcon from "@/assets/images/creator/check-mark.svg";

type RadioButtonProps = {
  isSelected: boolean;
  label: string;
  hashtag?: string;
  description?: string;
  className?: string;
  onClick: () => void;
};

const RadioButton = ({
  isSelected,
  label,
  className,
  hashtag,
  description,
  onClick,
}: RadioButtonProps) => {
  return (
    <div
      className={`flex items-center gap-2 cursor-pointer ${className || ""}`}
      onClick={onClick}
      role="radio"
      aria-checked={isSelected}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === "") onclick;
      }}
    >
      {isSelected ? (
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
      {/* <div className="flex flex-col sm:flex-row items-center gap-2"> */}
      <div className="flex flex-row items-center gap-2">
        <div className="flex items-center gap-2">
          <span className="text-20">{label}</span>
          {hashtag && <p className="text-orange-20">{hashtag}</p>}
        </div>
        {description && <p className="text-20">{description}</p>}
      </div>
    </div>
  );
};

export default RadioButton;
