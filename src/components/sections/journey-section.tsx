const JourneySection = () => {
    return (
      <div className="bg-[#FFFEF5] mx-auto">
        <div className="w-full mx-auto">
          <section className="flex flex-col md:flex-row items-center justify-around h-auto md:h-[580px] bg-[#FFFEF5] py-16 md:py-0 gap-2 xl:gap-6 relative">
            <div className="flex flex-col gap-6 md:gap-10  text-center md:text-left px-4 z-30">
              <div className="flex flex-col items-center gap-7 md:gap-10 w-full xl:w-[1140px] h-auto md:h-[402px] border-[#EFD702] border-[1px] justify-center px-2 md:px-28 py-10">
                <div className="flex flex-col gap-4 text-center max-w-full md:max-w-[564px]">
                  <p className="text-[32px] md:text-[48px] leading-[36px] md:leading-[53px] font-bold text-[#010101]">
                    Embrace the Journey Join Us Now!
                  </p>
                  <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#010101]">
                    Embrace the journey of endless possibilities. Join us now and
                    become part of a vibrant community that celebrates creativity,
                    knowledge sharing, and meaningful connections.
                  </p>
                </div>
                <div className="flex flex-col md:flex-row gap-4 md:gap-[18px] justify-center md:justify-start">
                  <button className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-6 md:px-[34px] py-2 md:py-[11px] text-sm md:text-base leading-5 md:leading-6 font-semibold rounded-full w-full md:w-[158px] h-[46px]">
                    Contact Us
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  };
  
  export default JourneySection;
  