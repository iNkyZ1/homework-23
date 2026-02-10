import type { RootState } from "src/app/store/types";

import { selectAllContacts, type Contact } from "src/entities/contact";

export const selectFavoritesState = (state: RootState) => state.favorites;

export const selectFavoriteIds = (state: RootState): string[] =>
  selectFavoritesState(state).ids;

export const selectIsFavorite = (
  state: RootState,
  contactId: string,
): boolean => selectFavoriteIds(state).includes(contactId);

export const selectFavoriteContacts = (state: RootState): Contact[] => {
  const ids = selectFavoriteIds(state);
  const contacts = selectAllContacts(state);

  return ids
    .map((id) => contacts.find((contact) => contact.id === id))
    .filter((contact): contact is Contact => Boolean(contact));
};
