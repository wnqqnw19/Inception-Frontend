import Image from "next/image";
import CreatorBackImg from "@/app/assets/homepage/creator-back.png";
import ServiceFeatureCard from "./ServiceFeatureCard";
import Possibilities from "@/data/Possibilities";

const EndlessPossibilities = () => {
  return (
    <div className="relative w-full flex justify-center bg-black lg:bg-white">
      <Image
        src={CreatorBackImg}
        alt="Creator Background Image"
        className="absolute top-0 left-0 w-full h-[1464px] hidden md:block z-20"
      />
      <div className="flex flex-col items-center gap-6 relative z-30 xl:px-[150px] pt-16 sm:pt-20 lg:pt-[150px] pb-[100px]">
        <p className="text-[32px] md:text-[48px] leading-[36px] md:leading-[53px] font-bold text-white">
          Endless possibilities
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {Possibilities.map((possibility, index) => (
            <ServiceFeatureCard
              key={index}
              icon={possibility.icon}
              title={possibility.title}
              description={possibility.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default EndlessPossibilities;
