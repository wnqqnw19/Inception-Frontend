import Image from "next/image";
import DiscordIcon from "@/app/assets/images/landing/creator/discord.png";
import TwitterIcon from "@/app/assets/images/landing/creator/twitter.png";
import FacebookIcon from "@/app/assets/images/landing/creator/facebook.png";
import InstagramIcon from "@/app/assets/images/landing/creator/instagram.png";

const CommunitySection = () => {
  return (
    <div className="w-full flex justify-center mt-10 mb-24">
      <div className="w-full md:w-[915px] h-[319px] relative px-3 ">
        <Image
          src={DiscordIcon}
          alt="Discord"
          className="absolute w-[45px] md:w-[53px] top-0 left-2 lg:left-0"
        />
        <Image
          src={TwitterIcon}
          alt="Twitter"
          className="absolute w-[45px] md:w-[53px] top-1 right-2 md:right-0"
        />
        <Image
          src={InstagramIcon}
          alt="Instagram"
          className="absolute w-[45px] md:w-[53px] bottom-0 left-4 md:left-9"
        />
        <Image
          src={FacebookIcon}
          alt="Facebook"
          className="absolute w-[45px] md:w-[53px] bottom-0 right-4"
        />
        <div className="flex flex-col items-center gap-10">
          <div className="flex flex-col text-center max-w-[677px] gap-3">
            <p className="text-3xl md:text-4xl lg:text-5xl leading-[48px] lg:leading-[53px] font-bold text-[#010101]">
              Our Community
            </p>
            <p className="text-base leading-6 font-normal text-[#010101]">
             {` Joining our community means becoming part of a vibrant tapestry of
              individuals who are eager to learn, grow, and support one another.
              Whether you're an enthusiast looking to delve deeper into your
              favorite hobby, an aspiring professional seeking guidance, or
              simply someone looking to connect with like-minded souls, you'll
              find a warm and welcoming home here.`}
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-4 md:gap-[18px] justify-center md:justify-start">
            <button className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-6 md:px-[34px] py-2 md:py-[11px] text-sm md:text-base leading-5 md:leading-6 font-semibold rounded-full w-full md:w-[238px] h-[46px]">
              Join Our Community
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunitySection;
