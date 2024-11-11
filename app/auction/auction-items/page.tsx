import PreNextBtn from "@/components/PrevNextBtn";

const AuctionItemsPage = () => {
  return (
    <div className="container pt-9 sm:pt-11 mx-auto">
      <div className="max-w-[1140px] mx-auto px-4 lg:px-0">
        <div className="flex flex-col justify-center items-center mt-[35px] sm:mt-[50px] gap-10">
          <div className="flex flex-col w-[400px] sm:w-[610px] lg:w-[808px] mx-auto">
            <p className="text-[21px] sm:text-[32px] leading-[26px] sm:leading-[42px] font-medium sm:font-bold mb-10 text-black text-center">
              Choose Items to Auction
            </p>
            <div>
              <div className="flex flex-row gap-[10px] items-center">
                <input type="radio" className="w-[32px]" />
                <span className="text-[20px] font-normal leading-8"></span>
              </div>
            </div>

            <div className="flex justify-end w-full">
              <PreNextBtn
                prevRouter="/auction/choose-sports"
                nextRouter="/auction/"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuctionItemsPage;
