import Image, { StaticImageData } from "next/image";

interface FeatureCardProps {
  icon: StaticImageData;
  title: string;
  description: string;
}

const ServiceFeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
}) => {
  return (
    <div className="w-full sm:w-[300px] md:w-[364px] h-auto sm:h-[300px] md:h-[363px] rounded-[15px] px-4 sm:px-6 md:px-[31px] pt-6 sm:pt-10 md:pt-[44px] hover:cursor-pointer hover:border hover:border-transparent hover:border-gradient-to-r hover:from-[#FEE403] hover:to-[#F26423] transition-all duration-300">
      <div className="flex flex-col gap-4 sm:gap-[20px] md:gap-[34px] items-center">
        <Image
          src={icon}
          alt={`${title} Icon`}
          width={50}
          height={50}
          className="sm:w-[60px] sm:h-[60px] md:w-[73px] md:h-[73px]"
        />
        <div className="flex flex-col gap-2 sm:gap-[6px] text-center">
          <p className="text-lg sm:text-xl md:text-2xl leading-7 sm:leading-8 md:leading-9 font-semibold text-[#FAFAFA]">
            {title}
          </p>
          <p className="text-sm sm:text-base font-normal leading-5 sm:leading-6 text-white max-w-[360px]">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ServiceFeatureCard;
