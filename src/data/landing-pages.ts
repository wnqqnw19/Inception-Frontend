import { type HomepageAboutUs } from "@/types";
import { type BrandStory } from "@/types";
import { type OurVision } from "@/types";

import MarketingSkechesImg from "@/app/assets/images/landing/homepage/making-skeches.png";
import BrandStoryImg from "@/app/assets/images/landing/about/brand-story.png";
import DancingImg from "@/app/assets/images/landing/about/dancing.png";

export const homepage_about: HomepageAboutUs[] = [
  {
    title: "About us",
    topContent:
      "We are a dynamic team of artists, tech enthusiasts, and industry experts who have come together to create a groundbreaking platform that combines the best elements of live video streaming, NFT auctions, and collaborative engagement. Our goal is to provide a space where creators can make unique content, connect with their audiences in unprecedented ways, and take control of their artistic journey.",
    bottomContent:
      "Inception was born from a passionate belief that artists and creators should have the freedom to share their work, connect with fans.",
    btnContent: "Learn More",
    bgColor: "black",
    textColor: "white",
    imgSrc: MarketingSkechesImg,
  },
];

export const brand_story: BrandStory[] = [
  {
    title: "Brand Story",
    topContent:
      "Inception was born from a passionate belief that artists and creators should have the freedom to share their work, connect with fans, and be fairly compensated for their talent. We set out to build a platform that transcends boundaries, fuses cutting-edge technology with artistic expression, and redefines the future of creative empowerment.",
    bottomContent:
      "We are a dynamic team of artists, tech enthusiasts, and industry experts who have come together to create a groundbreaking platform that combines the best elements of live video streaming, NFT auctions, and collaborative engagement",
    imgSrc: BrandStoryImg,
  },
];

export const our_vision: OurVision[] = [
  {
    title: "Our Vision",
    topContent:
      "We envision a world where artists are not bound by traditional barriers, where the creation and appreciation of art are democratized, and where creators are valued for their unique contributions. We aim to be the catalyst for this transformation, fostering a global community that celebrates the diversity and beauty of artistic expression.",
    bottomContent: "",
    btnContent: "Get Started",
    bgColor: "white",
    textColor: "#010101",
    imgSrc: DancingImg,
  },
];

