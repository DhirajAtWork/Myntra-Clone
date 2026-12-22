import { createSlice } from "@reduxjs/toolkit";

const WISHLIST_KEY = "myntra_wishlist";

function loadWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveWishlist(list) {
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
  } catch {
    // ignore storage errors
  }
}

const filtersSlice = createSlice({
  name: "filters",
  initialState: {
    searchQuery: "",
    selectedCategory: "All",
    wishlist: loadWishlist(),
    showWishlistOnly: false,
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
      state.showWishlistOnly = false;
    },
    toggleWishlistItem: (state, action) => {
      const id = action.payload;
      if (state.wishlist.includes(id)) {
        state.wishlist = state.wishlist.filter((itemId) => itemId !== id);
      } else {
        state.wishlist.push(id);
      }
      saveWishlist(state.wishlist);
    },
    toggleShowWishlistOnly: (state) => {
      state.showWishlistOnly = !state.showWishlistOnly;
    },
    resetFilters: (state) => {
      state.searchQuery = "";
      state.selectedCategory = "All";
      state.showWishlistOnly = false;
    },
  },
});

export const filtersActions = filtersSlice.actions;
export default filtersSlice;
