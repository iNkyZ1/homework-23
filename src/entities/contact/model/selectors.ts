import { createSelector } from "@reduxjs/toolkit";

import type { RootState } from "src/app/store/types";
import type { Contact } from "./types";

import { contactsApi } from "../api/contactsApi";

const selectContactsResult = contactsApi.endpoints.getContacts.select();

export const selectAllContacts = createSelector(
  selectContactsResult,
  (result): Contact[] => result.data ?? [],
);

export const selectContactById = (
  state: RootState,
  contactId: string,
): Contact | undefined =>
  selectAllContacts(state).find((c) => c.id === contactId);
