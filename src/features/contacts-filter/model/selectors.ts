import { createSelector } from "reselect";
import type { RootState } from "../../../app/store/types";

import { selectAllContacts } from "src/entities/contact";
import { selectAllGroups } from "src/entities/group";

export const selectContactsFilterState = (state: RootState) =>
  state.contactsFilter;

export const selectContactsFilterName = (state: RootState) =>
  selectContactsFilterState(state).name;

export const selectContactsFilterGroupId = (state: RootState) =>
  selectContactsFilterState(state).groupId;

export const selectFilteredContacts = createSelector(
  [
    selectAllContacts,
    selectContactsFilterName,
    selectContactsFilterGroupId,
    selectAllGroups,
  ],
  (contacts, filterName, filterGroupId, groups) => {
    let result = contacts;

    const name = filterName.trim().toLowerCase();
    if (name) {
      result = result.filter((c) => c.name.toLowerCase().includes(name));
    }

    if (filterGroupId) {
      const group = groups.find((g) => g.id === filterGroupId);
      if (!group) return [];

      const allowedIds = new Set(group.contactIds);
      result = result.filter((c) => allowedIds.has(c.id));
    }

    return result;
  },
);
