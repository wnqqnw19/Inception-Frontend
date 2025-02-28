import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface StreamState {
  roomName: string | null;
  liveVideoIpfsUrl: string | null;
}

const initialState: StreamState = {
  roomName: null,
  liveVideoIpfsUrl: null,
};

export const streamSlice = createSlice({
  name: "stream",
  initialState,
  reducers: {
    setRoomName: (state, action: PayloadAction<string | null>) => {
      state.roomName = action.payload;
    },
    setLiveVideoIpfsUrl: (state, action: PayloadAction<string | null>) => {
      state.liveVideoIpfsUrl = action.payload;
    },
  },
});

export const { setRoomName, setLiveVideoIpfsUrl } = streamSlice.actions;
