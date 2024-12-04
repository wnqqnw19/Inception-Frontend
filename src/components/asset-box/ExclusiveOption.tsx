import { updateCustomLabel } from "@/redux/slices/auctionSlice";
import { useState } from "react";
import { useDispatch } from "react-redux";

interface ExclusiveOptionProps {
  assetId: number;
  text: string | number;
}

const ExclusiveOption = ({ text, assetId }: ExclusiveOptionProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState("");
  const [isExistingValue, setIsExistingValue] = useState(false);

  const [exclusiveText, setExclusiveText] = useState(text);
  const [nonExclusiveInputShow, setNonExclusiveInputShow] = useState(true);

  const dispatch = useDispatch();

  const handleSave = () => {
    dispatch(
      updateCustomLabel({
        assetId,
        label: {
          text: value,
          isBorder: false,
          text_color: "e9182a",
        },
      })
    );
    setIsExistingValue(true);
    setIsEditing(false);
  };

  const handleToggleExclusive = () => {
    const newValue =
      exclusiveText === "Exclusive Limited Edition (No futuer Sales)"
        ? "Non-Exclusive Limited Batch (Future sales allowed)"
        : "Exclusive Limited Edition (No futuer Sales)";
    setExclusiveText(newValue);
    setNonExclusiveInputShow((prev) => !prev);
  };

  return (
    <div className="flex flex-row px-1">
      {nonExclusiveInputShow && (
        <div className="px-2 text-[#e9182a] max-w-[350px]">
          <span onClick={() => setIsEditing(true)}>
            {isExistingValue
              ? "# Digital Video Collectible No:"
              : "Enter number of Digital Video Collatibles"}
          </span>{" "}
          {isEditing ? (
            <input
              type="text"
              value={value}
              onBlur={handleSave}
              onChange={(e) => setValue(e.target.value)}
              className="border p-1 rounded outline-none w-[230px]"
              placeholder="Enter number of collectibles"
              autoFocus
            />
          ) : (
            <span>{value}</span>
          )}
        </div>
      )}
      <div
        onClick={handleToggleExclusive}
        className="text-[#1375BD] border-[#1375BD33] cursor-pointer"
      >
        {exclusiveText}
      </div>
    </div>
  );
};

export default ExclusiveOption;
