import React from "react";
import { Col, Row, Alert } from "react-bootstrap";

import { useAppSelector } from "src/app/store/hooks";
import {
  FavoriteToggleButton,
  selectFavoriteContacts,
} from "src/features/favorites";

import { ContactCard, useGetContactsQuery } from "src/entities/contact";
import { getApiErrorMessage } from "src/shared/api/getApiErrorMessage";

export function FavoritesPage() {
  const { isLoading, error, refetch } = useGetContactsQuery();
  const errorMessage = getApiErrorMessage(error);

  const favorites = useAppSelector(selectFavoriteContacts);

  if (isLoading) {
    return <Alert variant="info">Загрузка контактов...</Alert>;
  }

  if (errorMessage) {
    return (
      <div>
        <Alert variant="danger">
          Ошибка загрузки контактов: {errorMessage}
        </Alert>
        <button type="button" onClick={() => refetch()}>
          Повторить
        </button>
      </div>
    );
  }

  if (favorites.length === 0) {
    return <Alert variant="secondary">Избранных контактов нет</Alert>;
  }

  return (
    <Row xxl={4} className="g-4">
      {favorites.map((contact) => (
        <Col key={contact.id}>
          <ContactCard
            contact={contact}
            withLink
            actionSlot={<FavoriteToggleButton contactId={contact.id} />}
          />
        </Col>
      ))}
    </Row>
  );
}
