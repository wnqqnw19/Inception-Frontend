import { updateAssetLabel } from "@/redux/slices/auctionSlice";
import { RootState } from "@/redux/store";
import { type } from "os";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

interface AssetFieldProps {
  text: string | number;
  color: string;
  isBorder: boolean;
  assetId: number;
  labelIndex: number;
  onShowRoyaltiesModal: () => void;
  onShowPerpetualModal: () => void;
  onShowTypeOfLicenseModal: () => void;
}

const AssetField: React.FC<AssetFieldProps> = ({
  text,
  color,
  isBorder,
  assetId,
  labelIndex,
  onShowRoyaltiesModal,
  onShowPerpetualModal,
  onShowTypeOfLicenseModal,
}: AssetFieldProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState<string>(text.toString());

  const dispatch = useDispatch();

  const handleSave = () => {
    dispatch(updateAssetLabel({ assetId, labelIndex, newText: value }));
    setIsEditing(false);
  };

  const royalties = useSelector(
    (state: RootState) => state.auction.royalties[assetId]
  );

  const terms = useSelector(
    (state: RootState) => state.auction.termsData[assetId]
  );

  const typeoflicense = useSelector(
    (state: RootState) => state.auction.typeOfLicense[assetId]
  );

  const handleClickRoyalties = () => {
    onShowRoyaltiesModal();
  };

  const handleClickPerpetual = () => {
    onShowPerpetualModal();
    setValue(terms.selectedTerm as string);
  };

  const handleClickTypeOfLicense = () => {
    onShowTypeOfLicenseModal();
    setValue(typeoflicense?.type || "");
  };

  const handleToggleExclusive = () => {
    setValue((prev) => (prev === "Exclusive" ? "Non-Exclusive" : "Exclusive"));
    dispatch(updateAssetLabel({ assetId, labelIndex, newText: value }));
  };

  return (
    <div
      className={`w-fit px-2 ${
        color == "#1375BD"
          ? "text-[#1375BD] border-[#1375BD33] cursor-pointer"
          : color == "#e9182a"
          ? "text-[#e9182a]"
          : color == "#7030A0"
          ? "text-[#7030A0] border-[#7030A033] cursor-pointer"
          : "text-black"
      } ${isBorder && "border-[1px] rounded-[34px]"}`}
      onClick={() => {
        if (color == "#7030A0" && value.includes("Royalties")) {
          handleClickRoyalties();
        } else if (
          (color == "#7030A0" && value.includes("Years")) ||
          value.includes("Perpetual")
        ) {
          handleClickPerpetual();
        } else if (color == "#7030A0" && value.includes("License")) {
          handleClickTypeOfLicense();
        } else if (
          color == "#1375BD" &&
          (value === "Exclusive" || value === "Non-exclusive")
        ) {
          handleToggleExclusive();
        } else if (color == "#e9182a") {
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
        <>
          {color == "#e9182a" && (
            <span className="text-base font-normal leading-[26px]">
              {value}
            </span>
          )}
          {color === "#000000" && (
            <span className="text-base font-normal leading-[26px]">
              {value}
            </span>
          )}
          {color === "#7030A0" && (
            <span className="text-xs leading-4 font-medium">
              {royalties?.selectedRadioOption === "No" && (
                <span className="ml-2 text-xs leading-4 font-medium">No </span>
              )}
              {value}
              {royalties?.selectedRadioOption === "Yes" &&
                value.includes("Royalties") && (
                  <span className="text-xs leading-4 font-medium">
                    :&nbsp;Guaranteed Royalties:{" "}
                    {royalties.guaranteedPercentage || 0}
                    %, Standard: {royalties.standardPercentage || 0}% to creator
                  </span>
                )}
            </span>
          )}
          {color == "#1375BD" && (
            <span className="text-xs leading-4 font-medium">
              {" "}
              {value.includes("Perpetual") || value.includes("Years")
                ? terms.selectedTerm
                : value}
            </span>
          )}
          {/* {color === "#1375BD" && (
            <span className="text-xs leading-4 font-medium">
              {value.includes("License") ||
              value.includes("Personal Use License")
                ? typeoflicense.type
                : value}
            </span>
          )} */}
        </>
      )}
    </div>
  );
};

export default AssetField;
