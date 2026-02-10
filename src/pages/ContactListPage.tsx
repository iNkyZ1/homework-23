import React, { memo } from "react";
import { Alert, Col, Row } from "react-bootstrap";

import { useAppDispatch, useAppSelector } from "src/app/store/hooks";

import { ContactCard, useGetContactsQuery } from "src/entities/contact";
import { selectAllGroups, useGetGroupsQuery } from "src/entities/group";

import {
  FilterForm,
  FilterFormValues,
  selectContactsFilterGroupId,
  selectContactsFilterName,
  selectFilteredContacts,
  setContactsFilterGroup,
  setContactsFilterName,
} from "src/features/contacts-filter";

import { FavoriteToggleButton } from "src/features/favorites";

import { getApiErrorMessage } from "src/shared/api/getApiErrorMessage";

export const ContactListPage = memo(() => {
  const dispatch = useAppDispatch();

  const {
    isLoading: contactsLoading,
    error: contactsError,
    refetch: refetchContacts,
  } = useGetContactsQuery();

  const {
    isLoading: groupsLoading,
    error: groupsError,
    refetch: refetchGroups,
  } = useGetGroupsQuery();

  const groups = useAppSelector(selectAllGroups);
  const contacts = useAppSelector(selectFilteredContacts);

  const filterName = useAppSelector(selectContactsFilterName);
  const filterGroupId = useAppSelector(selectContactsFilterGroupId);

  const isLoading = contactsLoading || groupsLoading;

  const contactsErrorMessage = getApiErrorMessage(contactsError);
  const groupsErrorMessage = getApiErrorMessage(groupsError);
  const error = contactsErrorMessage ?? groupsErrorMessage;

  const onSubmit = (fv: Partial<FilterFormValues>) => {
    dispatch(setContactsFilterName(fv.name ?? ""));
    dispatch(setContactsFilterGroup(fv.groupId ? fv.groupId : null));
  };

  const handleRetry = () => {
    if (contactsErrorMessage) {
      refetchContacts();
      return;
    }

    refetchGroups();
  };

  return (
    <Row xxl={1}>
      <Col className="mb-3">
        <FilterForm
          groupContactsList={groups}
          initialValues={{
            name: filterName,
            groupId: filterGroupId ?? "",
          }}
          onSubmit={onSubmit}
        />
      </Col>

      <Col>
        {isLoading ? (
          <Alert variant="info">Загрузка данных...</Alert>
        ) : error ? (
          <div>
            <Alert variant="danger">Ошибка: {error}</Alert>
            <button type="button" onClick={handleRetry}>
              Повторить
            </button>
          </div>
        ) : contacts.length === 0 ? (
          <Alert variant="secondary">Контактов нет</Alert>
        ) : (
          <Row xxl={4} className="g-4">
            {contacts.map((contact) => (
              <Col key={contact.id}>
                <ContactCard
                  contact={contact}
                  withLink
                  actionSlot={<FavoriteToggleButton contactId={contact.id} />}
                />
              </Col>
            ))}
          </Row>
        )}
      </Col>
    </Row>
  );
});
