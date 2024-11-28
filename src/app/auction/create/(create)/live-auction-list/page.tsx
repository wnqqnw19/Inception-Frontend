"use client";

import PreNextBtn from "@/components/PrevNextBtn";

const CulinaryArtStylePage = () => {
  return (
    <div className="container pt-6 sm:pt-9 md:pt-11 mx-auto relative z-40">
      <div className="max-w-full md:max-w-[1140px] mx-auto px-4 lg:px-0">
        <div className="flex flex-col justify-center items-center mt-6 md:mt-[35px] lg:mt-[50px] gap-6 md:gap-10">
          <div className="flex flex-col w-full sm:w-[400px] md:w-[610px] lg:w-[808px] mx-auto">
            <div className="flex flex-col gap-2 items-center mb-6 md:mb-10">
              <p className="text-page-title text-center">
                Inception Live Auction List Item
              </p>
              <p className="text-description max-w-[570px] text-center">
                Hype your auction for the public to see on our homepage live
                feed. Answer some or all of these questions: (OPTIONAL)
              </p>
            </div>
            <div className="page-border-box">
              <div className="flex flex-col gap-1">
                <label htmlFor="age" className="text-medium">
                  How old are you?
                </label>
                <input
                  type="text"
                  className="input-style"
                  placeholder="Text"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="age" className="text-medium">
                  Where are you from?
                </label>
                <input
                  type="text"
                  className="input-style"
                  placeholder="Text"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="age" className="text-medium">
                  What is your profession?
                </label>
                <input
                  type="text"
                  className="input-style"
                  placeholder="Text"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="age" className="text-medium">
                  What's your unique talent?
                </label>
                <input
                  type="text"
                  className="input-style"
                  placeholder="Text"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="age" className="text-medium">
                  What are you auctioning?
                </label>
                <input
                  type="text"
                  className="input-style"
                  placeholder="Text"
                />
              </div>
            </div>

            <div className="flex justify-end w-full">
              <PreNextBtn
                prevRouter="/auction/create/content-category"
                nextRouter="/auction/create/choose-auction-items"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CulinaryArtStylePage;
