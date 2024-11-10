// import Header from "@/components/Header";

const VideoTypePage = () => {
  return (
    <div className="container pt-9 sm:pt-11 mx-auto">
      <div className="max-w-[1140px] mx-auto px-4 lg:px-0">
        <div className="flex flex-col gap-[10px]">
          <p className="text-[18px] leading-[23px] font-normal">
            Your Selections:
          </p>{" "}
          <div className="w-[113px] h-[25px] bg-[#F26423] rounded-[4px] px-[6px] py-[2px] text-white font-medium text-base leading-[21px]">
            Multi-Stream
          </div>
        </div>

        <div className="flex flex-col justify-center items-center mt-[35px] sm:mt-[50px] gap-10">
          <p className="text-[21px] sm:text-[32px] leading-[26px] sm:leading-[42px] font-medium sm:font-bold text-black max-w-[620px] text-center">
            What kind of video do you want to use for your auction (pick one)
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6">
            <div className="w-[211px] h-[202px] rounded-2xl bg-gradient-to-r from-[#FEE40332] to-[#F2642332] z-10 flex justify-center items-center">
              <div className="relative w-[209px] h-[200px] p-3 rounded-2xl z-20 bg-[#fffef3] text-center">
                {/* <Image src={} alt="" className=""/> */}
                <p className="absolute bottom-3 text-base leading-6 font-medium max-w-[177px]">
                  Single/Dual Stream <br></br> Video (1 Webcam and/ or 1 Desktop
                  Capture){" "}
                </p>
              </div>
            </div>

            <div className="w-[211px] h-[202px] rounded-2xl bg-gradient-to-r from-[#FEE40332] to-[#F2642332] z-10 flex justify-center items-center">
              <div className="relative w-[209px] h-[200px] p-3 rounded-2xl z-20 bg-[#fffef3] text-center">
                {/* <Image src={} alt="" className=""/> */}
                <p className="absolute bottom-3 text-base leading-6 font-medium max-w-[177px]">
                  Single/Dual Stream <br></br> Video (1 Webcam and/ or 1 Desktop
                  Capture){" "}
                </p>
              </div>
            </div>

            <div className="w-[211px] h-[202px] rounded-2xl bg-gradient-to-r from-[#FEE40332] to-[#F2642332] z-10 flex justify-center items-center">
              <div className="relative w-[209px] h-[200px] p-3 rounded-2xl z-20 bg-[#fffef3] text-center">
                {/* <Image src={} alt="" className=""/> */}
                <p className="absolute bottom-3 text-base leading-6 font-medium max-w-[177px]">
                  Single/Dual Stream <br></br> Video (1 Webcam and/ or 1 Desktop
                  Capture){" "}
                </p>
              </div>
            </div>

            <div className="w-[211px] h-[202px] rounded-2xl bg-gradient-to-r from-[#FEE40332] to-[#F2642332] z-10 flex justify-center items-center">
              <div className="relative w-[209px] h-[200px] p-3 rounded-2xl z-20 bg-[#fffef3] text-center">
                {/* <Image src={} alt="" className=""/> */}
                <p className="absolute bottom-3 text-base leading-6 font-medium max-w-[177px]">
                  Single/Dual Stream <br></br> Video (1 Webcam and/ or 1 Desktop
                  Capture){" "}
                </p>
              </div>
            </div>

            <div className="w-[211px] h-[202px] rounded-2xl bg-gradient-to-r from-[#FEE40332] to-[#F2642332] z-10 flex justify-center items-center">
              <div className="relative w-[209px] h-[200px] p-3 rounded-2xl z-20 bg-[#fffef3] text-center">
                {/* <Image src={} alt="" className=""/> */}
                <p className="absolute bottom-3 text-base leading-6 font-medium max-w-[177px]">
                  Single/Dual Stream <br></br> Video (1 Webcam and/ or 1 Desktop
                  Capture){" "}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end items-end gap-6 mt-[60px]">
          <div className="flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] w-[182px] h-[56px] rounded-full">
            <button className="bg-white text-black px-8 py-[10px] text-[20px] leading-[26px] font-bold rounded-[100px] w-[180px] h-[54px]">
              Previous
            </button>
          </div>

          <button className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-8 py-[10px] text-[20px] leading-[26px] font-bold rounded-[100px] w-[142px] h-[54px]">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoTypePage;
