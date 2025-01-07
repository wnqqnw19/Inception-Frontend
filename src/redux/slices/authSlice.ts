import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserStatus {
  role?: string;
  isExistingUser?: boolean;
}

interface AuthState {
  userStatus: UserStatus | null;
  loading: boolean;
  isLoggedIn?: boolean;
}

const initialState: AuthState = {
  userStatus: null,
  loading: false,
  isLoggedIn: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUserStatus: (
      state,
      action: PayloadAction<{
        role?: string;
        isExistingUser?: boolean;
      }>
    ) => {
      state.userStatus = action.payload;
    },

    reUserStatus: (state) => {
      state.userStatus = null;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setLoggedIn: (state, action: PayloadAction<boolean>) => {
      state.isLoggedIn = action.payload;
    },
  },
});

export const { setUserStatus, reUserStatus, setLoading, setLoggedIn } =
  authSlice.actions;
