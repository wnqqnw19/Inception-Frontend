interface GradientButtonProps {
  content: string;
  width?: string;
  className?: string;
}

export function GradientButton({ content }: GradientButtonProps) {
  return (
    <div className="flex flex-col md:flex-row gap-4 md:gap-[18px] justify-center md:justify-start">
      <button
        className={`bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-6 md:px-[34px] py-2 md:py-[11px] text-sm md:text-base leading-5 md:leading-6 font-semibold rounded-full h-[46px] w-full md:w-[158px]`}
      >
        {content}
      </button>
    </div>
  );
}
