import React from "react";
import { Alert } from "react-bootstrap";
import { useParams } from "react-router-dom";

import { useAppSelector } from "src/app/store/hooks";

import { FavoriteToggleButton } from "src/features/favorites";

import {
  ContactCard,
  selectContactById,
  useGetContactsQuery,
} from "src/entities/contact";
import { getApiErrorMessage } from "src/shared/api/getApiErrorMessage";

export function ContactPage() {
  const { contactId } = useParams<{ contactId: string }>();

  const { isLoading, error, refetch } = useGetContactsQuery();
  const errorMessage = getApiErrorMessage(error);

  const contact = useAppSelector((state) =>
    contactId ? selectContactById(state, contactId) : undefined,
  );

  if (isLoading) {
    return <Alert variant="info">Загрузка контакта...</Alert>;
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

  if (!contact) {
    return <Alert variant="warning">Контакт не найден</Alert>;
  }

  return (
    <ContactCard
      contact={contact}
      withLink={false}
      actionSlot={<FavoriteToggleButton contactId={contact.id} />}
    />
  );
}
