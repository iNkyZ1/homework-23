export { FilterForm } from "./ui/FilterForm";
export type { FilterFormValues } from "./ui/FilterForm";

export {
  selectContactsFilterName,
  selectContactsFilterGroupId,
  selectFilteredContacts,
} from "./model/selectors";

export {
  setContactsFilterName,
  setContactsFilterGroup,
  resetContactsFilter,
  contactsFilterReducer,
} from "./model/slice";

export type { ContactsFilterState } from "./model/types";
