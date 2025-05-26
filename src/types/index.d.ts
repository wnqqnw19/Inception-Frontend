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

export interface Wallet {
  address: string;
  percentage: number;
}

export interface Asset {
  id: number;
  title: string;
  exclusive?: string;
  transferrable?: string;
  license?: string;
  term?: string;
  copyright?: string | null;
  royalty?: string;
}

export interface GroupedAssets {
  groupId: number;
  priceType: string;
  priceUnit: string;
  price: string;
  wallets: Wallet[];
  assets: Asset[];
}

export interface AuctionSummaryResponse {
  auction: {
    token: string;
    video_type: number;
    video_content: string;
    sub_content: string[];
    start_date: string;
    start_time: string;
    timezone: string;
    live_duration: number;
    bidding_duration: {
      value: number;
      unit: string;
    };
  };
  groups: GroupedAssets[];
}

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

interface NFTRoyalty {
  id: string;
  creator: string;
  inception: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface NFTAsset {
  id: string;
  nftId: string;
  type: string;
  title: string;
  url: string;
  exclusivity: string;
  transferType: string;
  duration: string;
  geography: string;
  transferrability: string;
  license: string;
  copyright: string;
  royaltyId?: string;
  royalty?: NFTRoyalty;
  createdAt: string;
  updatedAt?: string;
  nFTRoyalty?: NFTRoyalty;
}

interface Wallet {
  id: string;
  additionalMetadataId?: string;
  address: string;
  percentage: string;
  createdAt?: string;
  updatedAt?: string;
}

interface AdditionalMetadata {
  id: string;
  nftId: string?;
  videoType: number?;
  contentType: string?;
  subContent: string[]?;
  createdAt: string?;
  updatedAt: string?;
  wallets: Wallet[];
}

interface NFTItem {
  id: string;
  nFTAuctionId: string;
  title: string;
  description: string;
  associatedArtwork: string | null;
  additionalMetadataId: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
  additionalMetadata?: AdditionalMetadata;
  assets: NFTAsset[];
}

export interface AuctionNFT {
  id: string;
  tokenId: string;
  minBid: string;
  paymentToken: String;
  currentBid: string;
  startTime: string | null;
  endTime: string;
  metadataURI: string;
  mediaUrl: string | null;
  mediaType: string | null;
  highestBidder: string | null;
  highestBid: string | null;
  paymentToken: string | null;
  bidderNum: number;
  totalBids: number;
  winner: string | null;
  winningBid: string | null;
  status: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  startedAt: string | null;
  endedAt: string | null;
  nft: NFTItem;
  bids?: any[]; 
}

export interface AuctionNFTById {
  id: string;
  title: string;
  description: string;
  assets: NFTAsset[];
  additionalMetadata: AdditionalMetadata;
  wallets: Wallet[];
}