import { createSlice } from "@reduxjs/toolkit";

// interface VideoContent {
//   title: string,
//   item: number
// }

interface AuctionState {
  videoType: number;
  // videoContent: VideoContent[];
  videoContent: string;
  isLoading: boolean;
}
const initialState: AuctionState = {
  videoType: 0,
  videoContent: "",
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
  },
});

export const { setVideoType, setVideoContent } = auctionSlice.actions;
