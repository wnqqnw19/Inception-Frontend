import { StaticImageData } from "next/image";

export type HomepageAboutUs = {
  title: string;
  topContent: string;
  bottomContent: string;
  imgSrc: StaticImageData;
  bgColor: string;
  textColor: string;
  btnContent: string;
};

export type OurVision = {
  title: string;
  topContent: string;
  bottomContent: string;
  imgSrc: StaticImageData;
  bgColor: string;
  textColor: string;
  btnContent: string;
};

export type BrandStory = {
  title: string;
  topContent: string;
  bottomContent: string;
  imgSrc: StaticImageData;
};

// summary

export type Wallet = {
  address: string;
  percentage: number;
};

export type Asset = {
  id: number;
  title: string;
  exclusive?: string;
  transferrable?: string;
  term?: string;
  license?: string;
  copyright?: string;
  royalty?: string;
  groupId: number;
  group: {
    priceType: string;
    priceUnit: string;
    price: string;
    unit?: string;
    wallets: Wallet[];
  };
};

export type GroupedAssets = {
  groupId: number;
  assets: Asset[];
};

// Auction

export type Assets = {
  auctionId: number;
  start_date: string;
  start_time: string;
  timezone: string;
  biddingValue: number;
  biddingUnit: string;
  live_duration: number;
  bidding_duration: {
    value: number;
    unit: string;
  };
  groups: {
    groupId: number;
    price: string;
    priceUnit: string;
    priceType: string;
    asset: { id: number }[];
    pinned?: boolean;
  }[];
};

export type AuctionState = {
  id: string;
  mediaUrl?: string;
  mediaType?: string;
  isLive: boolean;
  currentBid?: string;
  highestBidder?: string;
  totalBids?: number;
};

// upcoming

export type AssetForUpcoming = {
  id: number;
  title: string;
  exclusive?: string;
  transferrable?: string;
  term?: string;
  license?: string;
  copyright?: string;
  royalty?: string;
};

export type GroupForUpcoming = {
  groupId: number;
  price: string;
  priceUnit: string;
  priceType: string;
  wallets: Wallet[];
  asset: AssetForUpcoming[];
};

export type AuctionForUpcoming = {
  auctionId: number;
  video_type: number;
  video_content: string;
  subContent: string[];
  start_Date: string;
  start_Time: string;
  timezone: string;
  live_duration: number;
  bidding_duration: { value: number; unit: string };
  groups: GroupForUpcoming[];
};

export interface AuctionNfts {
  auctionId: number;
  bidderNum: number;
  createdAt: string;
  currentBid: string | null;
  description: string | null;
  endTime: string;
  endedAt: string | null;
  highestBid: string;
  highestBidder: string | null;
  id: number;
  isActive: boolean;
  mediaType: string | null;
  mediaUrl: string | null;
  metadataURI: string;
  minBid: string;
  startTime: string | null;
  startedAt: string | null;
  status: "ACTIVE" | "INACTIVE" | "COMPLETED";
  title: string | null;
  totalBids: number;
  updatedAt: string;
  winner: string | null;
  winningBid: string | null;
}

interface NFTAsset {
  id: string;
  tokenId: string;
  title: string;
  description: string;
  associatedArtwork: string | null;
  assets: any[];
  status: string;
}

interface Bid {
  // Add bid properties if needed
}

export interface NFTAuction {
  id: number;
  nftId: string;
  status: string;
  currentBid: string;
  endTime: string;
  minBid: string;
  totalBids: number;
  bids: Bid[];
  nft: NFTAsset[];
}
