import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserStatus {
  isExistingUser?: boolean;
  role?: string;
}

interface AuthState {
  userStatus: UserStatus | null;
  loading: boolean;
}

const initialState: AuthState = {
  userStatus: null,
  loading: true,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUserStatus: (
      state,
      action: PayloadAction<{ isExistingUser: boolean; role: string }>
    ) => {
      state.userStatus = action.payload;
    },

    reUserStatus: (state) => {
      state.userStatus = null;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { setUserStatus, reUserStatus, setLoading } = authSlice.actions;
