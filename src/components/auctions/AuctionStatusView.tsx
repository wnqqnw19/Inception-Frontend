import AssetCarousel from "../ui/carousel/CreatorCarousel";
interface AssetCarouselProps {
  setLoading: (loading: boolean) => void;
  setIsAuctionExist: (isAuction: boolean) => void;
}
const AuctionStatusView = ({
  setLoading,
  setIsAuctionExist,
}: AssetCarouselProps) => {
  return (
    <div className="w-full">
      <AssetCarousel setLoading={setLoading} setIsAuctionExist={setIsAuctionExist} />
    </div>
  );
};

export default AuctionStatusView;
