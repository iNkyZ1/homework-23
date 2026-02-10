import { createSelector } from "@reduxjs/toolkit";

import type { RootState } from "src/app/store/types";
import type { Group } from "./types";

import { groupsApi } from "../api/groupsApi";
import { getApiErrorMessage } from "src/shared/api/getApiErrorMessage";

const selectGroupsResult = groupsApi.endpoints.getGroups.select();

export const selectAllGroups = createSelector(
  selectGroupsResult,
  (result): Group[] => result.data ?? [],
);

export const selectGroupById = (
  state: RootState,
  groupId: string,
): Group | undefined => selectAllGroups(state).find((g) => g.id === groupId);

export const selectGroupsLoading = createSelector(
  selectGroupsResult,
  (result): boolean => result.status === "pending",
);

export const selectGroupsError = createSelector(
  selectGroupsResult,
  (result): string | null => getApiErrorMessage(result.error),
);
