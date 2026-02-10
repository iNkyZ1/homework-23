import { baseApi } from "src/shared/api/baseApi";

import type { Group } from "../model/types";

export const groupsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getGroups: build.query<Group[], void>({
      query: () => "/groups.json",
    }),
  }),
  overrideExisting: false,
});

export const { useGetGroupsQuery } = groupsApi;
