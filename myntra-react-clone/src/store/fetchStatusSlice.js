import { createSlice } from "@reduxjs/toolkit";

const fetchStatusSlice = createSlice({
  name: "fetchStatus",
  initialState: {
    fetchDone: false,
    currentlyFetching: false,
    error: null,
  },
  reducers: {
    markFetchDone: (state) => {
      state.fetchDone = true;
    },
    markFetchingStarted: (state) => {
      state.currentlyFetching = true;
      state.error = null;
    },
    markFetchingFinisihed: (state) => {
      state.currentlyFetching = false;
    },
    markFetchError: (state, action) => {
      state.currentlyFetching = false;
      state.error = action.payload || "Failed to load products.";
    },
    resetFetchStatus: (state) => {
      state.fetchDone = false;
      state.currentlyFetching = false;
      state.error = null;
    },
  },
});

export const fetchStatusActions = fetchStatusSlice.actions;
export default fetchStatusSlice;
