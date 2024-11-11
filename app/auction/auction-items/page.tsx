import PreNextBtn from "@/components/PrevNextBtn";
import QuestionsBtn from "@/components/QuestionsBtn";

const AuctionItemsPage = () => {
  return (
    <div className="container pt-9 sm:pt-11 mx-auto">
      <div className="max-w-[1140px] mx-auto px-4 lg:px-0">
        <div className="flex flex-col justify-center items-center mt-[35px] sm:mt-[50px] gap-10">
          <div className="flex flex-col w-[400px] sm:w-[610px] lg:w-[808px] mx-auto">
            <p className="text-[21px] sm:text-[32px] leading-[26px] sm:leading-[42px] font-medium sm:font-bold mb-10 text-black text-center">
              Choose Items to Auction
            </p>
            <div className="flex flex-col gap-8">
              <div className="flex flex-row justify-between gap-[10px] items-center">
                <div>
                  <input type="radio" className="w-[32px]" />
                  <span className="text-[20px] font-normal leading-8">
                    Digital video collectibles from the live stream
                  </span>
                </div>
                <QuestionsBtn />
              </div>

              <div className="flex flex-row justify-between gap-[10px] items-center">
                <div>
                  <input type="radio" className="w-[32px]" />
                  <span className="text-[20px] font-normal leading-8">
                    Copyright rights for the live stream video
                  </span>
                </div>
                <QuestionsBtn />
              </div>

              <div className="flex flex-row justify-between gap-[10px] items-center">
                <div>
                  <input type="radio" className="w-[32px]" />
                  <span className="text-[20px] font-normal leading-8">
                    Asset(s) (physical or digital) created during the live
                    stream
                  </span>
                </div>
                <QuestionsBtn />
              </div>

              <div className="flex flex-row justify-between gap-[10px] items-center">
                <div>
                  <input type="radio" className="w-[32px]" />
                  <span className="text-[20px] font-normal leading-8">
                    File upload (before auction, like OpenSea)
                  </span>
                </div>
                <QuestionsBtn />
              </div>

              <div className="flex flex-row justify-between gap-[10px] items-center">
                <div>
                  <input type="radio" className="w-[32px]" />
                  <span className="text-[20px] font-normal leading-8">
                    Unscalpable Tickets
                  </span>
                </div>
                <QuestionsBtn />
              </div>

              <div className="flex flex-row justify-between gap-[10px] items-center">
                <div>
                  <input type="radio" className="w-[32px]" />
                  <span className="text-[20px] font-normal leading-8">
                    Text Based Asset
                  </span>
                </div>
                <QuestionsBtn />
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
