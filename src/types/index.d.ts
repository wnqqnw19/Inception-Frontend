import { StaticImageData } from "next/image";

export interface HomepageAboutUs {
  title: string;
  topContent: string;
  bottomContent: string;
  imgSrc: StaticImageData;
  bgColor: string;
  textColor: string;
  btnContent: string;
}

export interface OurVision {
  title: string;
  topContent: string;
  bottomContent: string;
  imgSrc: StaticImageData;
  bgColor: string;
  textColor: string;
  btnContent: string;
}

export interface BrandStory {
  title: string;
  topContent: string;
  bottomContent: string;
  imgSrc: StaticImageData;
}