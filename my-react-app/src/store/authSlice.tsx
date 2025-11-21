import { createSlice } from "@reduxjs/toolkit";

import type { UserType } from "../types/types";

interface AuthState {
  userType: UserType;
}

const initialState: AuthState = {
  userType: "costumer"
};

const authSlice = createSlice({
  name: "authSlice",
  initialState,
  reducers: {
    toggleUserType: (state) => {
      state.userType = state.userType === "costumer" ? "manager" : "costumer";
    }
  }
});

export const { toggleUserType } = authSlice.actions;
export default authSlice.reducer;