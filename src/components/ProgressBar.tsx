type ProgressBarProps = {
    progress: number;
  };
  
  const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
    return (
      <div className="w-full flex justify-center pt-6 sm:pt-8">
        <div className="w-[605px] md:w-[735px] lg:w-[1024px] xl:w-[1140px] px-4 sm:px-0">
          <p className="text-base sm:text-xl font-bold leading-6 sm:leading-[26px] text-yellow-400 text-right pb-3">
            {progress}%
          </p>
          <div className="relative h-[6px] sm:h-[10px] mx-auto bg-[#FFF9C7] rounded-full overflow-hidden">
            <div
              className="absolute h-[6px] sm:h-[10px] bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>
    );
  };
  
  export default ProgressBar;
  