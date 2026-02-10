import { combineReducers } from "redux";

import { baseApi } from "src/shared/api/baseApi";

import { favoritesReducer } from "src/features/favorites/model/reducer";
import { contactsFilterReducer } from "src/features/contacts-filter/model/reducer";

export const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,

  favorites: favoritesReducer,
  contactsFilter: contactsFilterReducer,
});
