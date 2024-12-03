import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface GroupedAsset {
  assetId: string;
  groupId: number;
}

interface GroupedAssetsState {
  groupedAssets: GroupedAsset[];
}

const initialState: GroupedAssetsState = {
  groupedAssets: [],
};

export const groupedAssetsSlice = createSlice({
  name: "groupedAssets",
  initialState,
  reducers: {
    setAssetGroup: (
      state,
      action: PayloadAction<{ assetId: string; groupId: number }>
    ) => {
      const { assetId, groupId } = action.payload;

      const existingAsset = state.groupedAssets.find(
        (item) => item.assetId === assetId
      );

      if (existingAsset) {
        existingAsset.groupId = groupId;
      } else {
        state.groupedAssets.push({ assetId, groupId });
      }
      state.groupedAssets.sort((a, b)=> a.groupId - b.groupId )
    },
  },
});

export const { setAssetGroup } = groupedAssetsSlice.actions;
