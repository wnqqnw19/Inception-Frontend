import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserStatus {
  isExistingUser?: boolean;
  role?: string;
}

interface AuthState {
  userStatus: UserStatus | null;
}

const initialState: AuthState = {
  userStatus: null,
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
  },
});

export const { setUserStatus, reUserStatus } = authSlice.actions;
