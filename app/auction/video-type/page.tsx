import PreNextBtn from "@/components/PrevNextBtn";
import LiveStreamingIcon from "@/app/assets/live-streaming.svg";
import MultiStreamIcon from "@/app/assets/multi-stream.svg";
import CollaborativeVideoIcon from "@/app/assets/collaboration-video.svg";
import NoVideoIcon from "@/app/assets/no-video.svg";
import NoAudioIcon from "@/app/assets/no-audio.svg";
import Image from "next/image";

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
                <Image
                  src={LiveStreamingIcon}
                  alt="Live Streaming"
                  width={60}
                  height={60}
                  className="mx-1 my-1"
                />
                <p className="absolute bottom-3 text-base leading-6 font-medium max-w-[177px]">
                  Single/Dual Stream <br></br> Video (1 Webcam and/ or 1 Desktop
                  Capture){" "}
                </p>
              </div>
            </div>

            <div className="w-[211px] h-[202px] rounded-2xl bg-gradient-to-r from-[#FEE40332] to-[#F2642332] z-10 flex justify-center items-center">
              <div className="relative w-[209px] h-[200px] p-3 rounded-2xl z-20 bg-[#fffef3] text-center">
                <Image
                  src={MultiStreamIcon}
                  alt="Live Streaming"
                  width={60}
                  height={60}
                  className="mx-1 my-1"
                />
                <p className="absolute bottom-3 text-base leading-6 font-medium max-w-[177px]">
                  Single/Dual Stream <br></br> Video (1 Webcam and/ or 1 Desktop
                  Capture){" "}
                </p>
              </div>
            </div>

            <div className="w-[211px] h-[202px] rounded-2xl bg-gradient-to-r from-[#FEE40332] to-[#F2642332] z-10 flex justify-center items-center">
              <div className="relative w-[209px] h-[200px] p-3 rounded-2xl z-20 bg-[#fffef3] text-center">
                <Image
                  src={CollaborativeVideoIcon}
                  alt="Live Streaming"
                  width={60}
                  height={60}
                  className="mx-1 my-1"
                />
                <p className="absolute bottom-3 text-base leading-6 font-medium max-w-[177px]">
                  Single/Dual Stream <br></br> Video (1 Webcam and/ or 1 Desktop
                  Capture){" "}
                </p>
              </div>
            </div>

            <div className="w-[211px] h-[202px] rounded-2xl bg-gradient-to-r from-[#FEE40332] to-[#F2642332] z-10 flex justify-center items-center">
              <div className="relative w-[209px] h-[200px] p-3 rounded-2xl z-20 bg-[#fffef3] text-center">
                <Image
                  src={NoVideoIcon}
                  alt="Live Streaming"
                  width={60}
                  height={60}
                  className="mx-1 my-1"
                />
                <p className="absolute bottom-3 text-base leading-6 font-medium max-w-[177px]">
                  Single/Dual Stream <br></br> Video (1 Webcam and/ or 1 Desktop
                  Capture){" "}
                </p>
              </div>
            </div>

            <div className="w-[211px] h-[202px] rounded-2xl bg-gradient-to-r from-[#FEE40332] to-[#F2642332] z-10 flex justify-center items-center">
              <div className="relative w-[209px] h-[200px] p-3 rounded-2xl z-20 bg-[#fffef3] text-center">
                <Image
                  src={NoAudioIcon}
                  alt="Live Streaming"
                  width={60}
                  height={60}
                  className="mx-1 my-1"
                />
                <p className="absolute bottom-3 text-base leading-6 font-medium max-w-[177px]">
                  Single/Dual Stream <br></br> Video (1 Webcam and/ or 1 Desktop
                  Capture){" "}
                </p>
              </div>
            </div>
          </div>

          <div className="w-full flex justify-end md:pr-[174px] xl:pr-0">
            <PreNextBtn
              prevRouter="/auction"
              nextRouter="/auction/content-category"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoTypePage;
