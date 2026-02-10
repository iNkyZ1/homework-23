import { combineReducers } from "redux";

import { baseApi } from "src/shared/api/baseApi";

import { groupsReducer } from "src/entities/group/model/reducer";
import { favoritesReducer } from "src/features/favorites/model/reducer";
import { contactsFilterReducer } from "src/features/contacts-filter/model/reducer";

export const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,

  groups: groupsReducer,
  favorites: favoritesReducer,
  contactsFilter: contactsFilterReducer,
});
