import {
  updateAssetLabel,
  updateCustomLabel,
} from "@/redux/slices/auctionSlice";
import { RootState } from "@/redux/store";
import { useEffect, useRef, useState } from "react";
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
  onShowCopyrightModal: () => void;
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
  onShowCopyrightModal,
}: AssetFieldProps) => {
  const SharpRef = useRef(false);

  const [isEditing, setIsEditing] = useState(false);
  const [isSharpEditing, setIsSharpEditing] = useState(false);

  const [value, setValue] = useState<string>(text.toString());
  const [sharpValue, setSharpValue] = useState<string | number>("");

  const [nonExclusiveInputShow, setNonExclusiveInputShow] = useState(
    value.includes("Non-exclusive")
  );
  const dispatch = useDispatch();

  const handleSharpSave = () => {
    if (SharpRef.current) {
      SharpRef.current = false;
      return;
    }
    dispatch(
      updateCustomLabel({
        assetId,
        label: {
          text: sharpValue,
          isBorder: false,
          text_color: "e9182a",
        },
      })
    );
    setIsSharpEditing(false);
  };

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
    // setValue(terms.selectedTerm as string);
    console.log(value)
  };

  const handleClickCopyright = () => {
    onShowCopyrightModal();
  };

  const handleClickTypeOfLicense = () => {
    onShowTypeOfLicenseModal();
    setValue(typeoflicense?.type || "");
  };

  const handleToggleExclusive = () => {
    const newValue =
      value === "Exclusive Limited Edition (No futuer Sales)"
        ? "Non-Exclusive Limited Batch (Future sales allowed)"
        : "Exclusive Limited Edition (No futuer Sales)";
    setValue(newValue);
    setNonExclusiveInputShow(
      newValue === "Non-Exclusive Limited Batch (Future sales allowed)"
    );
    dispatch(updateAssetLabel({ assetId, labelIndex, newText: value }));
  };

  return (
    <div className="flex flex-row gap-2">
      {nonExclusiveInputShow && (
        <div className="w-fit px-2 text-[#e9182a]">
          <span
            onClick={() => {
              setIsSharpEditing(true);
            }}
          >
            # Digital Video Collectible:
          </span>{" "}
          {isSharpEditing ? (
            <input
              type="text"
              value={sharpValue}
              onBlur={handleSharpSave}
              onChange={(e) => setSharpValue(e.target.value)}
              className="border p-1 rounded outline-none"
              placeholder="Enter number of collectibles"
              autoFocus
            />
          ) : (
            <span>{sharpValue}</span>
          )}
        </div>
      )}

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
          console.log({ color });
          if (color == "#7030A0" && value.includes("Royalties")) {
            handleClickRoyalties();
          } else if (color == "#7030A0" && value.includes("Copyright")) {
            handleClickCopyright();
          } else if (color == "#7030A0" && value.includes("Years")) {
            handleClickPerpetual();
          } else if (color == "#7030A0" && value.includes("Perpetual")) {
            handleClickPerpetual();
          } else if (color == "#7030A0" && value.includes("License")) {
            handleClickTypeOfLicense();
          } else if (
            color == "#1375BD" &&
            (value.includes("Exclusive") || value.includes("Non-exclusive"))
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
            onBlur={handleSave}
            onChange={(e) => setValue(e.target.value)}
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
                  <span className="ml-2 text-xs leading-4 font-medium">
                    No{" "}
                  </span>
                )}
                {value}
                {royalties?.selectedRadioOption === "Yes" &&
                  value.includes("Royalties") && (
                    <span className="text-xs leading-4 font-medium">
                      :&nbsp;Guaranteed Royalties:{" "}
                      {royalties.guaranteedPercentage || 0}
                      %, Standard: {royalties.standardPercentage || 0}% to
                      creator
                    </span>
                  )}
              </span>
            )}
            {/* {color == "#7030A0" && value.includes("Perpetual") && <>{value}</>} */}
            {color == "#1375BD" && (
              <span className="text-xs leading-4 font-medium">{value}</span>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AssetField;
