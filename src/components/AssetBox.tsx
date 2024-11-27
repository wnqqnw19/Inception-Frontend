import AssetField from "./AssetField";

type Label = {
    text: string | number;
    isBorder: boolean;
    text_color: string;
  };
  
type Asset = {
    number: number | string;
    title: string;
    hashtag: boolean;
    labels: Label[];
};

type Props = {
  assets: Asset[];
  handleEdit: () => void;
};

const AssetBox: React.FC<Props> = ({ assets, handleEdit }) => {
  return (
    <div className="flex flex-col">
      {assets.map((asset, aindex) => {
        return (
          <div key={aindex}>
            <div className="flex flex-col w-full my-1 rounded-2xl border border-[#F2642350] bg-[#F2642315] px-4 py-4 md:py-[17px] gap-2 md:gap-[10px]">
              <div className="flex justify-center items-center w-fit px-1 h-[24px] md:h-[25px] bg-[#F26423] rounded-[4px] text-white text-center text-sm md:text-base leading-5 md:leading-[21px]">
                Assets #{asset.number}
              </div>
              <p className="text-base leading-[26px] font-normal text-black">
                {asset.title}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {asset.hashtag && (
                  <span className="text-[#F26423]">#, &nbsp; </span>
                )}
                {asset.labels.map((iitem, idx) => (
                  <div key={idx}>
                    <AssetField
                      text={iitem.text}
                      color={iitem.text_color}
                      isBorder={iitem.isBorder}
                      onEdit={handleEdit}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AssetBox;
