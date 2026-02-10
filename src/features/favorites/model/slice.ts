import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import type { FavoritesState } from "./types";

const initialState: FavoritesState = {
  ids: [],
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addFavorite(state, action: PayloadAction<string>) {
      const id = action.payload;

      if (!state.ids.includes(id)) {
        state.ids.push(id);
      }
    },

    removeFavorite(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.ids = state.ids.filter((existingId) => existingId !== id);
    },

    toggleFavorite(state, action: PayloadAction<string>) {
      const id = action.payload;

      const hasId = state.ids.includes(id);
      state.ids = hasId
        ? state.ids.filter((existingId) => existingId !== id)
        : [...state.ids, id];
    },
  },
});

export const { addFavorite, removeFavorite, toggleFavorite } =
  favoritesSlice.actions;

export const favoritesReducer = favoritesSlice.reducer;
