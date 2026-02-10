import { baseApi } from "src/shared/api/baseApi";

import type { Contact } from "../model/types";

export const contactsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getContacts: build.query<Contact[], void>({
      query: () => "/contacts.json",
    }),
  }),
  overrideExisting: false,
});

export const { useGetContactsQuery } = contactsApi;
