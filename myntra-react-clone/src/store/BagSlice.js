import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "myntra_bag";

function loadBag() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBag(bag) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
  } catch {
    // ignore storage errors
  }
}

const bagSlice = createSlice({
  name: "bag",
  initialState: loadBag(),
  reducers: {
    addToBag: (state, action) => {
      if (!state.includes(action.payload)) {
        state.push(action.payload);
        saveBag(state);
      }
    },
    removeToBag: (state, action) => {
      const next = state.filter((itemId) => itemId !== action.payload);
      saveBag(next);
      return next;
    },
    clearBag: () => {
      saveBag([]);
      return [];
    },
  },
});

export const bagActions = bagSlice.actions;
export default bagSlice;
