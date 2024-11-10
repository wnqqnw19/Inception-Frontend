import DropdownSection from "@/components/DropdownSection";
import PopUpModal from "@/components/PopUpModal";
import PreNextBtn from "@/components/PrevNextBtn";

const contentItem = [
  { name: "Music" },
  { name: "Art" },
  { name: "Writing" },
  { name: "Visual Art" },
];

const ContentCategoryPage = () => {
  return (
    <div className="container pt-9 sm:pt-11 mx-auto">
      <PopUpModal />
      <div className="max-w-[1140px] mx-auto px-4 lg:px-0">
        <div className="flex flex-col gap-[10px]">
          <p className="text-[18px] leading-[23px] font-normal">
            Your Selections:
          </p>{" "}
          <div className="flex items-center gap-2">
            <div className="w-[78px] h-[25px] bg-[#F26423] rounded-[4px] px-[6px] py-[2px] text-white font-medium text-base leading-[21px]">
              Asset #1
            </div>
            <p className="text-[18px] font-normal leading-[24px]">
              2 Auctioned Single/Dual Stream{" "}
              <span className="font-bold text-[#F26423]">Music</span> Video
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center mt-[35px] sm:mt-[50px] gap-10">
          <div className="flex flex-col w-[400px] sm:w-[610px] lg:w-[808px] mx-auto gap-10">
            <p className="text-[21px] sm:text-[32px] leading-[26px] sm:leading-[42px] font-medium sm:font-bold text-black text-center">
              Categorize the Video Content
            </p>
            <div className="border-[1px] rounded-2xl px-8 pb-8 border-[#cbd0d7]">
              <DropdownSection
                title="Arts (Copyrightable)"
                items={contentItem}
                initialVisibleItems={3}
              />
            </div>
          </div>
        </div>
        <PreNextBtn prevRouter="/auction/video-type" nextRouter="/auction/" />
      </div>
    </div>
  );
};

export default ContentCategoryPage;
