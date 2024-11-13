import Image from "next/image";
import Logo from "../app/assets/auction/Logo.svg";

const Header = () => {
  return (
    <header className="w-full h-[101px] bg-gradient-to-r from-[#F26423] to-[#FEE403] z-10">
      <div className="w-full h-[100px] flex justify-center items-center z-30 bg-black">
        <Image src={Logo} alt="Logo" width={209} height={53} />
      </div>
    </header>
  );
};

export default Header;
