import {
  updateCustomLabel,
  setLimitedEditionAssetNum,
} from "@/redux/slices/auctionSlice";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

interface ExclusiveOptionProps {
  assetId: number;
  text: string | number;
  assetitle?: string;
}

const ExclusiveOption = ({
  text,
  assetId,
  assetitle,
}: ExclusiveOptionProps) => {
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
      exclusiveText === "Exclusive Limited Edition (No Future Sales)"
        ? "Non-Exclusive Limited Batch (Future Sales allowed)"
        : "Exclusive Limited Edition (No Future Sales)";
    setExclusiveText(newValue);
    setNonExclusiveInputShow((prev) => !prev);
  };

  useEffect(() => {
    dispatch(
      setLimitedEditionAssetNum({
        assetId: assetId.toString(),
        total_number: Number(value),
      })
    );
  }, [value]);

  return (
    <div className="flex flex-col sm:flex-row px-1 gap-1">
      {nonExclusiveInputShow && (
        <div className="px-2 text-[#e9182a] max-w-[350px]">
          <span className="text-16" onClick={() => setIsEditing(true)}>
            {isExistingValue
              ? `# ${assetitle} No:`
              : `Enter number of ${assetitle}`}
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
        className="w-fit h-[28px] text-16 text-[#1375BD] border rounded-[34px] border-[#1375BD33] px-2 cursor-pointer"
      >
        {exclusiveText}
      </div>
    </div>
  );
};

export default ExclusiveOption;
