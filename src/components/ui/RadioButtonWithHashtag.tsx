import Image from "next/image";
import CheckMarkIcon from "@/assets/images/creator/check-mark.svg";

type RadioButtonProps = {
  isSelected: boolean;
  label: React.ReactNode;
  hashtag: string;
  onClick: () => void;
};

const RadioButtonWithHashtag = ({
  isSelected,
  label,
  hashtag,
  onClick,
}: RadioButtonProps) => {
  return (
    <div className="flex items-center gap-5" onClick={onClick}>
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
      <span className="text-base sm:text-xl leading-6 sm:leading-8 font-normal text-[#000000] flex gap-3 items-center">
        {label}
        {hashtag && (
          <a
            href="#"
            className="text-base font-normal leading-[22px] text-[#F26423]"
          >
            {hashtag}
          </a>
        )}
      </span>
    </div>
  );
};

export default RadioButtonWithHashtag;
