import { StaticImageData } from "next/image";
import ComposerImg from "@/app/assets/images/landing/homepage/composer.png";
import SonwriterImg from "@/app/assets/images/landing/homepage/songwriter.png";
import BackstageImg from "@/app/assets/images/landing/homepage/backstage.png";

interface AuctionItem {
  imageSrc: StaticImageData;
  currentBid: string;
  description: string;
}

const auction_card_items: AuctionItem[] = [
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

export default auction_card_items;
