"use client";


const LiveAuctionListItemSection = () => {
  return (
    <div className="flex flex-col w-full sm:w-[400px] md:w-[610px] lg:w-[808px] mx-auto">
      <div className="flex flex-col gap-2 items-center mb-6 md:mb-10">
        <p className="text-page-title text-center">
          Inception Live Auction List Item
        </p>
        <p className="text-16 max-w-[570px] text-center">
          Hype your auction for the public to see on our homepage live feed.
          Answer some or all of these questions: (OPTIONAL)
        </p>
      </div>
      <div className="page-border-box">
        <div className="flex flex-col gap-1">
          <label htmlFor="age" className="text-20">
            How old are you?
          </label>
          <input type="text" className="input-style" placeholder="Text" />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="age" className="text-20">
            Where are you from?
          </label>
          <input type="text" className="input-style" placeholder="Text" />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="age" className="text-20">
            What is your profession?
          </label>
          <input type="text" className="input-style" placeholder="Text" />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="age" className="text-20">
            What's your unique talent?
          </label>
          <input type="text" className="input-style" placeholder="Text" />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="age" className="text-20">
            What are you auctioning?
          </label>
          <input type="text" className="input-style" placeholder="Text" />
        </div>
      </div>

    </div>
  );
};

export default LiveAuctionListItemSection;
