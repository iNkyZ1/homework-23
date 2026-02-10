import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import type { ContactsFilterState } from "./types";

const initialState: ContactsFilterState = {
  name: "",
  groupId: null,
};

const contactsFilterSlice = createSlice({
  name: "contactsFilter",
  initialState,
  reducers: {
    setContactsFilterName(state, action: PayloadAction<string>) {
      state.name = action.payload;
    },
    setContactsFilterGroup(state, action: PayloadAction<string | null>) {
      state.groupId = action.payload;
    },
    resetContactsFilter() {
      return initialState;
    },
  },
});

export const {
  setContactsFilterName,
  setContactsFilterGroup,
  resetContactsFilter,
} = contactsFilterSlice.actions;

export const contactsFilterReducer = contactsFilterSlice.reducer;
