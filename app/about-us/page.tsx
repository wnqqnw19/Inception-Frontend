import Image from "next/image";
import MeetingImg from "@/app/assets/homepage/about-us/meeting.png";

const AboutUsPage = () => {
  return (
    <div className="bg-white text-gray-800mx-auto mt-[100px]">
      <div className="w-full max-w-[1440px] mx-auto">
        <section className="flex items-center relative h-auto md:h-[435px] py-10 md:py-0">
          <Image
            src={MeetingImg}
            alt="Meeting Image"
            height={435}
            className="w-full h-auto md:h-full object-cover absolute top-0 left-0 z-20"
          />
          <div className="w-full flex justify-center items-center z-30 relative">
            <p className="text-3xl md:text-[80px] leading-tight md:leading-[88px] font-bold text-white text-center px-4 md:px-0">
              About us
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutUsPage;
