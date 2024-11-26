import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// interface VideoContent {
//   title: string,
//   item: number
// }

interface AuctionState {
  videoType: number;
  // videoContent: VideoContent[];
  videoContent: string;
  subContent: string[];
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
    setSubContent: (state, action: PayloadAction<string[]>) => {
      state.subContent = action.payload;
    },
  },
});

export const { setVideoType, setVideoContent, setSubContent } =
  auctionSlice.actions;
