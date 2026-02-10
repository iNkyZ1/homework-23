export { GroupContactsCard } from "./ui/GroupContactsCard";

export {
  selectAllGroups,
  selectGroupById,
  selectGroupsLoading,
  selectGroupsError,
} from "./model/selectors";

export { groupsApi, useGetGroupsQuery } from "./api/groupsApi";

export type { Group } from "./model/types";
