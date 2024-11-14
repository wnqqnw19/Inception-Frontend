import Image from "next/image";
import ServicesHeroImg from "@/app/assets/homepage/services/services-hero.png";
import AuctionCreationImg from "@/app/assets/homepage/services/auction-creation.png";
import ArtisticGuardImg from "@/app/assets/homepage/services/artistic-guard.png";
import MySteryAuctionImg from "@/app/assets/homepage/services/mystery-auction.png";
import MusicFusionImg from "@/app/assets/homepage/services/music-fusion.png";
import ShowcaseSecretImg from "@/app/assets/homepage/services/showcase-secrets.png";
import LogoLeftIcon from "@/app/assets/homepage/about-us/logo-left.png";
import LogoRightIcon from "@/app/assets/homepage/about-us/logo-right.png";

const ServicesPage = () => {
  return (
    <div className="bg-white text-gray-800mx-auto mt-[100px]">
      <div className="w-full max-w-[1440px] mx-auto">
        <section className="flex items-center relative h-auto md:h-[435px] py-10 md:py-0">
          <Image
            src={ServicesHeroImg}
            alt="Services Hero"
            height={435}
            className="w-full h-auto md:h-full object-cover absolute top-0 left-0 z-20"
          />
          <div className="w-full flex justify-center items-center z-30 relative">
            <p className="text-3xl md:text-[80px] leading-tight md:leading-[88px] font-bold text-white text-center px-4 md:px-0">
              Our services
            </p>
          </div>
        </section>

        <section className="flex flex-col md:flex-row items-center justify-center h-auto md:h-[600px] bg-white mt-8 md:mt-16 py-10 md:py-0 gap-2 xl:gap-6">
          <div className="flex flex-col gap-6 md:gap-10 max-w-full md:max-w-[559px] text-center md:text-left px-4">
            <div className="flex flex-col gap-2 md:gap-[14px]">
              <div className="flex flex-col gap-4  md:max-w-[470px] lg:max-w-[516px]">
                <p className="text-[32px] md:text-[48px] leading-[36px] md:leading-[53px] font-bold text-[#010101]">
                  Auction Creations
                </p>
                <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#010101]">
                  Welcome to our innovative platform that empowers creators to
                  showcase and monetize their artistic journey like never
                  before! With our custom auction feature, artists can now take
                  their audience on an exclusive behind-the-scenes tour of their
                  creative process, making it an unforgettable experience for
                  both the creator and their fans.
                </p>
              </div>
              <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#010101]">
                {` So whether you're an artist looking to monetize your creative
                process or an art enthusiast seeking an unforgettable and
                immersive experience, our custom auctions are here to
                revolutionize the way art is shared, appreciated, and
                celebrated.`}
              </p>
            </div>
          </div>

          <div className="mt-8 md:mt-0 px-2 xl:px-0">
            <Image
              src={AuctionCreationImg}
              alt="Hero Image"
              width={581}
              height={451}
              className="w-full md:w-[581px] h-auto"
            />
          </div>
        </section>
        <section className="flex flex-col md:flex-row items-center justify-around h-auto md:h-[600px] bg-white gap-4 xl:gap-6 mb-10 sm:mb-16">
          <div className="mt-8 md:mt-0 px-2 xl:px-0 ml-0 xl:ml-[130px]">
            <Image
              src={ArtisticGuardImg}
              alt="Hero Image"
              width={591}
              height={451}
              className="w-full md:w-[591px] h-auto"
            />
          </div>
          <div className="flex flex-col gap-6 md:gap-10 max-w-full md:max-w-[559px] text-center md:text-left px-4 xl:mr-[140px]">
            <div className="flex flex-col gap-2 md:gap-[14px]">
              <div className="flex flex-col gap-4  md:max-w-[516px]">
                <p className="text-[32px] md:text-[48px] leading-[36px] md:leading-[53px] font-bold text-[#010101]">
                  Artistic Rights Guard
                </p>
                <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#010101]">
                  {` At our platform, we prioritize the protection and control of
                  artists' intellectual property rights. When creators choose to
                  associate their artworks with NFTs (Non-Fungible Tokens), we
                  implement robust measures to secure copyright rights, ensuring
                  that their artistic works are safeguarded and respected.`}
                </p>
              </div>
              <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#010101]">
                We believe that every artist deserves recognition, protection,
                and fair compensation for their artistic contributions to the
                world.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-4 md:gap-[18px] justify-center md:justify-start">
              <button className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-6 md:px-[34px] py-2 md:py-[11px] text-sm md:text-base leading-5 md:leading-6 font-semibold rounded-full w-full md:w-[190px] h-[46px]">
                Get Started
              </button>
            </div>
          </div>
        </section>

        <section className="flex flex-col md:flex-row items-center justify-around h-auto md:h-[580px] bg-[#010101] py-16 md:py-0 gap-2 xl:gap-6 relative">
          <div className="absolute top-1/2 -translate-y-1/2 left-0 z-20">
            <Image
              src={LogoLeftIcon}
              alt="Hero Image"
              width={315}
              height={341}
              className="w-[150px] md:w-[315px] h-auto"
            />
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-0 z-20">
            <Image
              src={LogoRightIcon}
              alt="Hero Image"
              width={315}
              height={341}
              className="w-[150px] md:w-[315px] h-auto"
            />
          </div>
          <div className="flex flex-col gap-6 md:gap-10  text-center md:text-left px-4 z-30">
            <div className="flex flex-col items-center gap-7 md:gap-10">
              <div className="flex flex-col gap-4 text-center max-w-full md:max-w-[660px]">
                <p className="text-[32px] md:text-[48px] leading-[36px] md:leading-[53px] font-bold text-[#FAFAFA]">
                  Creative Connections
                </p>
                <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#FAFAFA]">
                  At our platform, we recognize the importance of community and
                  connection in the creative process. We go beyond being a mere
                  marketplace and strive to create a vibrant ecosystem where
                  artists can engage directly with their fans and even find
                  potential collaborators. From the very inception of their
                  creations, artists can interact with their audience, share
                  ideas, and receive valuable feedback, making the creative
                  journey a collaborative and enriching experience.
                </p>
              </div>
              <div className="flex flex-col md:flex-row gap-4 md:gap-[18px] justify-center md:justify-start">
                <button className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-6 md:px-[34px] py-2 md:py-[11px] text-sm md:text-base leading-5 md:leading-6 font-semibold rounded-full w-full md:w-[161px] h-[46px]">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="flex flex-col md:flex-row items-center justify-center h-auto md:h-[600px] bg-[#010101] pt-5 md:pt-0 pb-10 sm:mb-8 gap-2 xl:gap-6">
          <div className="flex flex-col gap-6 md:gap-10 max-w-full md:max-w-[559px] text-center md:text-left px-4">
            <div className="flex flex-col gap-2 md:gap-[14px]">
              <div className="flex flex-col gap-4  md:max-w-[470px] lg:max-w-[516px]">
                <p className="text-[32px] md:text-[48px] leading-[36px] md:leading-[53px] font-bold text-[#FAFAFA]">
                  Mystery Auctions
                </p>
                <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#FAFAFA]">
                  At our revolutionary platform, we believe in empowering
                  musicians to take control of their own destinies and break
                  free from the constraints of traditional intermediaries. By
                  eliminating the need for record labels and challenging unfair
                  streaming practices, we enable artists to earn fair
                  compensation for their hard work and talent.
                </p>
              </div>
              <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#FAFAFA]">
                Through a direct-to-fan approach, musicians can now connect
                directly with their audience, build meaningful relationships,
                and retain a larger portion of their earnings.
              </p>
            </div>
          </div>

          <div className="mt-8 md:mt-0 px-2 xl:px-0">
            <Image
              src={MySteryAuctionImg}
              alt="Hero Image"
              width={581}
              height={451}
              className="w-full md:w-[581px] h-auto"
            />
          </div>
        </section>

        <section className="flex flex-col md:flex-row items-center justify-around h-auto md:h-[600px] bg-white gap-4 xl:gap-6 mt-8 md:mt-[130px]">
          <div className="mt-8 md:mt-0 px-2 xl:px-0 ml-0 xl:ml-[130px]">
            <Image
              src={MusicFusionImg}
              alt="Music Fusion"
              width={591}
              height={451}
              className="w-full md:w-[591px] h-auto"
            />
          </div>
          <div className="flex flex-col gap-6 md:gap-10 max-w-full md:max-w-[559px] text-center md:text-left px-4 xl:mr-[140px]">
            <div className="flex flex-col gap-2 md:gap-[14px]">
              <div className="flex flex-col gap-4  md:max-w-[516px]">
                <p className="text-[32px] md:text-[48px] leading-[36px] md:leading-[53px] font-bold text-[#010101]">
                  Music Fusion
                </p>
                <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#010101]">
                  At our platform, we offer musicians a powerful way to reach a
                  global audience and showcase their talent through our curated
                  compilation streams of new music. Our team of music
                  enthusiasts and experts carefully curate playlists featuring
                  the best emerging artists from various genres. By being part
                  of these compilations, musicians gain exposure to a diverse
                  and engaged audience, opening up exciting opportunities for
                  discovery and fanbase growth.
                </p>
              </div>
              <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#010101]">
                Through our compilation streams, artists can transcend
                geographical boundaries and connect with music lovers from all
                corners of the world.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-4 md:gap-[18px] justify-center md:justify-start">
              <button className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-6 md:px-[34px] py-2 md:py-[11px] text-sm md:text-base leading-5 md:leading-6 font-semibold rounded-full w-full md:w-[190px] h-[46px]">
                Get Started
              </button>
            </div>
          </div>
        </section>
        <section className="flex flex-col md:flex-row items-center justify-center h-auto md:h-[600px] bg-white py-10 md:py-0 sm:mb-8 gap-2 xl:gap-6">
          <div className="flex flex-col gap-6 md:gap-10 max-w-full md:max-w-[559px] text-center md:text-left px-4">
            <div className="flex flex-col gap-2 md:gap-[14px]">
              <div className="flex flex-col gap-4  md:max-w-[470px] lg:max-w-[516px]">
                <p className="text-[32px] md:text-[48px] leading-[36px] md:leading-[53px] font-bold text-[#010101]">
                  Showcase Secrets
                </p>
                <p className="text-sm md:text-base leading-5 md:leading-6 font-normal text-[#010101]">
                  {`Welcome to our innovative platform that offers musicians and creators unique TV show-like experiences, taking their artistic journey to thrilling new heights. Imagine the excitement of auctioning your songs while keeping your identity a mystery until the grand reveal at the end. Our "Masked Musician" feature allows artists to create an aura of mystery, captivating the audience as they bid on the songs purely based on their artistic merit.`}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 md:mt-0 px-2 xl:px-0">
            <Image
              src={ShowcaseSecretImg}
              alt="Hero Image"
              width={581}
              height={451}
              className="w-full md:w-[581px] h-auto"
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default ServicesPage;
