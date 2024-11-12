import DropdownSection from "@/components/DropdownSection";
import PreNextBtn from "@/components/PrevNextBtn";
import SportsContentCategory from "@/data/SportsContentCategory";

const ChooseSportsPage = () => {
  return (
    <div className="container pt-9 sm:pt-11 mx-auto">
      <div className="max-w-[1140px] mx-auto px-4 lg:px-0">
        <div className="flex flex-col justify-center items-center mt-[35px] sm:mt-[50px] gap-10">
          <div className="flex flex-col w-[400px] sm:w-[610px] lg:w-[808px] mx-auto">
            <p className="text-[21px] sm:text-[32px] leading-[26px] sm:leading-[42px] font-medium sm:font-bold mb-10 text-black text-center">
              Choose Your Sports(Select Any One)
            </p>
            <div className="border-[1px] rounded-2xl px-8 pb-8 border-[#cbd0d7] mb-4">
              <div className="divide-y divide-[#cbd0d7]">
                {SportsContentCategory.map((category, index) => (
                  <div key={index}>
                    <DropdownSection
                      title={category.title}
                      items={category.options.map((option) => ({
                        name: option.name,
                        hashtag: option.hashtag,
                      }))}
                      initialVisibleItems={3}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end w-full">
              <PreNextBtn
                prevRouter="/auction/culinary-art"
                nextRouter="/auction/auction-items"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChooseSportsPage;
