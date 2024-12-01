import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Asset = {
  number: number | string;
  title: string;
  hashtag: boolean;
  labels: {
    text: string | number;
    isBorder: boolean;
    text_color: string;
  }[];
};
interface AuctionState {
  videoType: number;
  videoContent: string;
  subContent: any[];
  isLoading: boolean;
  selectedAssets: Asset[];
}
const initialState: AuctionState = {
  videoType: 0,
  videoContent: "",
  subContent: [],
  selectedAssets: [],
  isLoading: true,
};

export const auctionSlice = createSlice({
  name: "auction",
  initialState,
  reducers: {
    setVideoType: (state, action) => {
      state.videoType = action.payload;
    },
    setVideoContent: (state, action) => {
      state.videoContent = action.payload;
    },
    setSubContent: (state, action: PayloadAction<any[]>) => {
      const temp = action.payload;
      state.subContent = [...temp];
    },
    setSelectedAssets: (state, action: PayloadAction<Asset[]>) => {
      state.selectedAssets = action.payload;
    },
  },
});

export const {
  setVideoType,
  setVideoContent,
  setSubContent,
  setSelectedAssets,
} = auctionSlice.actions;
