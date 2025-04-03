import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Asset {
  number: number | string;
  title: string;
  hashtag: boolean;
  labels: {
    text: string | number;
    isBorder: boolean;
    text_color: string;
  }[];
}

interface BiddingPreferences {
  // priceType: string;
  fee: string;
  feeCurrency: string;
  startingBid: string;
  startingBidCurrency: string;
  wallets: {
    address: string;
    percentage: number;
  }[];
}

interface Reminder {
  [key: string]: string | number;
}

interface AuctionState {
  videoType: number;
  videoContent: string;
  subContent: any[];
  isLoading: boolean;
  selectedAssets: Asset[];
  selectedIndices: number[];
  royalties: {
    [assetId: string]: {
      guaranteedPercentage: number | "";
      standardPercentage: number | "";
    };
  };
  termsData: {
    [assetId: string]: {
      selectedTerm: string | null;
      performanceRequirements: string;
      optionToRenew: string;
    };
  };

  typeOfLicense: {
    [assetId: string]: {
      type: string;
    };
  };

  biddingPreferences: {
    [groupId: number]: BiddingPreferences;
  };

  copyrightTitle: {
    [assetId: string]: {
      title: string | number;
      textareas: string[];
    };
  };
  compositionDefinition: string;
  limitedEditionAssetNumber: {
    [assetId: string]: {
      total_number: number;
    };
  };
  co_owner: {
    address: string;
    percentage: number;
  }[];
  selectedSongVersion: number;
  categoryLiveCreation: string;
  startImmediately: boolean;
  startDate: string;
  startTime: string;
  timeZone: string;
  liveDuration: number | null;
  biddingDuration: any;
  reminders: Reminder[];
  currentBid: string;
  highestBidder: string;
  totalBids: number;
}

// interface CopyrightState {
//   checkboxes: boolean[];
//   textareas: string[];
// }

const initialState: AuctionState = {
  videoType: 0,
  videoContent: "",
  subContent: [],
  selectedAssets: [],
  selectedIndices: [],
  selectedSongVersion: 0,
  co_owner: [],
  royalties: {},
  typeOfLicense: {},
  categoryLiveCreation: "",
  compositionDefinition: "",
  limitedEditionAssetNumber: {},
  isLoading: true,
  termsData: {},
  biddingPreferences: {},
  copyrightTitle: {},
  startImmediately: false,
  startDate: "",
  startTime: "",
  timeZone: "",
  liveDuration: 0,
  biddingDuration: null,
  reminders: [],
  currentBid: "",
  highestBidder: "",
  totalBids: 0,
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

    setSelectedItemIndices: (state, action: PayloadAction<number[]>) => {
      state.selectedIndices = action.payload;
    },

    setCategoryLiveCreation: (state, action) => {
      state.categoryLiveCreation = action.payload;
    },

    setCompositionDefinition: (state, action) => {
      state.compositionDefinition = action.payload;
    },

    setLimitedEditionAssetNum: (
      state,
      action: PayloadAction<{ assetId: string; total_number: number }>
    ) => {
      const { assetId, total_number } = action.payload;
      state.limitedEditionAssetNumber[assetId] = { total_number };
    },

    setCoOwner: (state, action) => {
      state.co_owner = action.payload;
    },

    appendSelectedAssets: (state, action: PayloadAction<Asset[]>) => {
      state.selectedAssets = [...state.selectedAssets, ...action.payload];
    },

    removeAsset: (state, action: PayloadAction<number>) => {
      state.selectedAssets = state.selectedAssets.filter(
        (asset) => asset.number !== action.payload
      );
    },

    setSongVersion: (state, action: PayloadAction<number>) => {
      state.selectedSongVersion = action.payload;
    },

    // Update a specific lable text for an asset
    updateAssetLabel: (
      state,
      action: PayloadAction<{
        assetId: number | string;
        labelIndex: number;
        newText: string;
      }>
    ) => {
      const { assetId, labelIndex, newText } = action.payload;

      const asset = state.selectedAssets.find(
        (asset) => asset.number === assetId
      );

      if (asset && asset.labels[labelIndex]) {
        asset.labels[labelIndex].text = newText;
      }
    },

    // Adds or updates a custom label for an a asset
    updateCustomLabel: (
      state,
      action: PayloadAction<{
        assetId: number | string;
        label: {
          text: string | number;
          isBorder: boolean;
          text_color: string;
        };
      }>
    ) => {
      const { assetId, label } = action.payload;

      const asset = state.selectedAssets.find(
        (asset) => asset.number === assetId
      );

      if (asset) {
        asset.labels = [label, ...asset.labels];
      }
    },

    updateRoyalties: (
      state,
      action: PayloadAction<{
        assetId: number | string;
        labelIndex: number;
        newText: string;
        royalties: {
          guaranteedPercentage: number | "";
          standardPercentage: number | "";
        };
      }>
    ) => {
      const { assetId, royalties, labelIndex, newText } = action.payload;

      state.royalties[assetId] = royalties;

      const asset = state.selectedAssets.find(
        (asset) => asset.number === assetId
      );

      if (asset && asset.labels[labelIndex]) {
        asset.labels[labelIndex].text = newText;
      }
    },

    updateTermsModalData: (
      state,
      action: PayloadAction<{
        assetId: number | string;
        labelIndex: number;
        newText: string;
        TermsData: {
          selectedTerm: string | null;
          performanceRequirements: string;
          optionToRenew: string;
        };
      }>
    ) => {
      const { assetId, labelIndex, TermsData, newText } = action.payload;

      state.termsData[assetId] = TermsData;

      const asset = state.selectedAssets.find(
        (asset) => asset.number === assetId
      );

      if (asset && asset.labels[labelIndex]) {
        asset.labels[labelIndex].text = newText;
      }
    },

    updateTypeOfLicense: (
      state,
      action: PayloadAction<{
        assetId: number | string;
        labelIndex: number;
        newText: string;
        typeOfLicense: {
          type: string;
        };
      }>
    ) => {
      const { assetId, typeOfLicense, labelIndex, newText } = action.payload;

      state.typeOfLicense[assetId] = typeOfLicense;

      const asset = state.selectedAssets.find(
        (asset) => asset.number === assetId
      );

      if (asset && asset.labels[labelIndex]) {
        asset.labels[labelIndex].text = newText;
      }
    },

    addBiddingPreferences: (
      state,
      action: PayloadAction<{
        groupId: number;
        preferences: BiddingPreferences;
      }>
    ) => {
      const { groupId, preferences } = action.payload;

      if (!state.biddingPreferences) {
        state.biddingPreferences = {};
      }

      state.biddingPreferences[groupId + 1] = preferences;
    },
    // copyright management
    updateCopyrightTitle: (
      state,
      action: PayloadAction<{
        assetId: number | string;
        labelIndex: number;
        newText: string;
        copyright: {
          title: string | number;
          textareas: string[];
        };
      }>
    ) => {
      const { assetId, labelIndex, newText, copyright } = action.payload;

      state.copyrightTitle[assetId] = copyright;

      const asset = state.selectedAssets.find(
        (asset) => asset.number === assetId
      );

      if (asset && asset.labels[labelIndex]) {
        asset.labels[labelIndex].text = newText;
      }
    },

    scheduleAuction: (
      state,
      action: PayloadAction<{
        startImmediately: boolean;
        formattedStartDate: string;
        formattedStartTime: string;
        timeZone: string;
        liveDuration: number | null;
        biddingDuration: { value: number; unit: string } | undefined;
        reminders: Reminder[];
      }>
    ) => {
      state.startImmediately = action.payload.startImmediately;
      state.startDate = action.payload.formattedStartDate;
      state.startTime = action.payload.formattedStartTime;
      state.timeZone = action.payload.timeZone;
      state.liveDuration = action.payload.liveDuration ?? null;
      state.biddingDuration = action.payload.biddingDuration ?? null;
      state.reminders = action.payload.reminders;
    },

    updateCurrentBid: (
      state,
      action: PayloadAction<{
        currentBid: string;
        highestBidder: string;
        totalBids: number;
      }>
    ) => {
      state.currentBid = action.payload.currentBid;
      state.highestBidder = action.payload.highestBidder;
      state.totalBids = action.payload.totalBids;
    },
  },
});

export const {
  setVideoType,
  setVideoContent,
  setSubContent,
  setSelectedAssets,
  setSelectedItemIndices,
  setSongVersion,
  updateAssetLabel,
  appendSelectedAssets,
  setLimitedEditionAssetNum,
  setCoOwner,
  setCompositionDefinition,
  setCategoryLiveCreation,
  removeAsset,
  updateRoyalties,
  updateTermsModalData,
  updateTypeOfLicense,
  updateCustomLabel,
  addBiddingPreferences,
  updateCopyrightTitle,
  scheduleAuction,
  updateCurrentBid,
} = auctionSlice.actions;
