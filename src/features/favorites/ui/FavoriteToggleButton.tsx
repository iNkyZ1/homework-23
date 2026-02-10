import React, { memo } from "react";

import { useAppDispatch, useAppSelector } from "src/app/store/hooks";

import { selectIsFavorite, toggleFavorite } from "src/features/favorites";

interface FavoriteToggleButtonProps {
  contactId: string;
}

export const FavoriteToggleButton = memo<FavoriteToggleButtonProps>(
  ({ contactId }) => {
    const dispatch = useAppDispatch();
    const isFavorite = useAppSelector((state) =>
      selectIsFavorite(state, contactId),
    );

    const onClick = () => {
      dispatch(toggleFavorite(contactId));
    };

    return (
      <button type="button" onClick={onClick}>
        {isFavorite ? "★" : "☆"}
      </button>
    );
  },
);
