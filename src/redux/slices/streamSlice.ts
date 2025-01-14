import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface StreamState {
  roomName: string | null;
}

const initialState: StreamState = {
  roomName: null,
};

export const streamSlice = createSlice({
  name: "stream",
  initialState,
  reducers: {
    setRoomName: (state, action: PayloadAction<string | null>) => {
    //   console.log("room Name in redux:", action.payload);
      state.roomName = action.payload;
    },
  },
});

export const { setRoomName } = streamSlice.actions;
