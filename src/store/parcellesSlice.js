import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const parcellesSlice = createSlice({
  name: "parcelles",
  initialState,
  reducers: {
    setParcelles: (state, action) => {
      state.items = action.payload;
      state.loading = false;
      state.error = null;
    },
    addParcelle: (state, action) => {
      state.items.unshift(action.payload);
    },
    updateParcelleInStore: (state, action) => {
      const index = state.items.findIndex((p) => p._id === action.payload._id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    removeParcelle: (state, action) => {
      state.items = state.items.filter((p) => p._id !== action.payload);
    },
    setLoading: (state) => {
      state.loading = true;
    },
    setError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { setParcelles, addParcelle, updateParcelleInStore, removeParcelle, setLoading, setError } = parcellesSlice.actions;
export default parcellesSlice.reducer;