export { FavoriteToggleButton } from "./ui/FavoriteToggleButton";

export { selectFavoriteContacts, selectIsFavorite } from "./model/selectors";

export {
  addFavorite,
  removeFavorite,
  toggleFavorite,
  favoritesReducer,
} from "./model/slice";

export type { FavoriteContactsDto } from "./model/FavoriteContactsDto";
