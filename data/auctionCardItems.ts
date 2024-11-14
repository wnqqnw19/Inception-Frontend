import ComposerImg from "@/app/assets/homepage/live-auctions/composer.png";
import SonwriterImg from "@/app/assets/homepage/live-auctions/songwriter.png";
import BackstageImg from "@/app/assets/homepage/live-auctions/backstage.png";
import { StaticImageData } from "next/image";

interface AuctionItem {
  imageSrc: StaticImageData;
  currentBid: string;
  description: string;
}

const AuctionCardItems: AuctionItem[] = [
  {
    imageSrc: SonwriterImg,
    currentBid: "$5000",
    description:
      "Full Copyright, MP3, and master of song, LOGICX file, MP4 files of video feeds 1-4",
  },
  {
    imageSrc: ComposerImg,
    currentBid: "$50",
    description: "Zoom session with Musician",
  },
  {
    imageSrc: BackstageImg,
    currentBid: "$1000",
    description:
      "2 Backstage passes for event on January 30, 2022 at Madison Square Garden",
  },
];

export default AuctionCardItems