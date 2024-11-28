import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuctionState {
  videoType: number;
  videoContent: string;
  subContent: any[];
  isLoading: boolean;
}
const initialState: AuctionState = {
  videoType: 0,
  videoContent: "",
  subContent: [],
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
  },
});

export const {
  setVideoType,
  setVideoContent,
  setSubContent,
} = auctionSlice.actions;
