import { useState } from "react";

interface AssetFieldProps {
  text: string | number;
  color: string;
  isBorder: boolean;
  onShowRoyaltiesModal: () => void;
  onEdit: (value: string) => void;
}

const AssetField: React.FC<AssetFieldProps> = ({
  text,
  color,
  isBorder,
  onShowRoyaltiesModal,
  onEdit,
}: AssetFieldProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState<string>(text.toString());

  const handleSave = () => {
    onEdit(value);
    setIsEditing(false);
  };

  const handleClickRoyalties = () => {
    onShowRoyaltiesModal();
  };

  return (
    <div
      className={`w-fit px-2 ${
        color == "#1375BD"
          ? "text-[#1375BD] border-[#1375BD33]"
          : color == "#F26423"
          ? "text-[#F26423]"
          : color == "#7030A0"
          ? "text-[#7030A0] border-[#7030A033]"
          : "text-black"
      } ${isBorder && "border-[1px] rounded-[34px]"}`}
      onClick={() => {
        if (color == "#7030A0") {
          handleClickRoyalties();
        } else if (color == "#1375BD") {
          setIsEditing(true);
        }
      }}
    >
      {isEditing ? (
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={handleSave}
          className="border p-1 rounded outline-none"
          autoFocus
        />
      ) : (
        <span
          className={` ${
            color == "#000000"
              ? "text-base font-normal leading-[26px]"
              : "text-xs leading-4 font-medium"
          }`}
        >
          {value}
        </span>
      )}
    </div>
  );
};

export default AssetField;
