import { configureStore } from "@reduxjs/toolkit";
import { auctionSlice } from "./slices/auctionSlice";
import { groupedAssetsSlice } from "./slices/groupSlice";
import { authSlice } from "./slices/authSlice";

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const store = configureStore({
  reducer: {
    auction: auctionSlice.reducer,
    groupAsset: groupedAssetsSlice.reducer,
    auth: authSlice.reducer,
  },
});
