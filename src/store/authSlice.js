import { createSlice } from "@reduxjs/toolkit";
import { isAuthenticated, getUserName } from "../services/auth";

const initialState = {
  isLoggedIn: isAuthenticated(),
  name: getUserName() || null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.isLoggedIn = true;
      state.name = action.payload.name;
    },
    logoutSuccess: (state) => {
      state.isLoggedIn = false;
      state.name = null;
    },
  },
});

export const { loginSuccess, logoutSuccess } = authSlice.actions;
export default authSlice.reducer;