import AssetCarousel from "../ui/carousel/CreatorCarousel";
interface AssetCarouselProps {
  setLoading: (loading: boolean) => void;
}
const AuctionStatusView = ({setLoading}: AssetCarouselProps) => {
  return (
    <div className="w-full">
      <AssetCarousel setLoading={setLoading} />
    </div>
  );
};

export default AuctionStatusView;
