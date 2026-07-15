import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import parcellesReducer from "./parcellesSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    parcelles: parcellesReducer,
  },
});