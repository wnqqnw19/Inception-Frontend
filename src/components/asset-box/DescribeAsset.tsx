import { updateCustomLabel } from "@/redux/slices/auctionSlice";
import { useState } from "react";
import { useDispatch } from "react-redux";

interface DescribeAssetProps {
  assetId: number;
  text: string | number;
}

const DescribeAsset = ({ text, assetId }: DescribeAssetProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState("");
  const [isExistingValue, setIsExistingValue] = useState(false);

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

  return (
    <div className="flex flex-row px-1">
      <div className="px-2 text-[#e9182a] max-w-[350px]">
        <span className="text-16" onClick={() => setIsEditing(true)}>
          {isExistingValue ? "# Description:" : "Describe:"}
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
    </div>
  );
};

export default DescribeAsset;
