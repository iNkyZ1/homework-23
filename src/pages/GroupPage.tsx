import React from "react";
import { useParams } from "react-router-dom";
import { Col, Row, Alert } from "react-bootstrap";

import { useAppDispatch, useAppSelector } from "src/app/store/hooks";

import { FavoriteToggleButton } from "src/features/favorites";

import {
  loadGroups,
  selectGroupById,
  selectGroupsError,
  selectGroupsLoading,
  GroupContactsCard,
} from "src/entities/group";

import {
  selectAllContacts,
  useGetContactsQuery,
  ContactCard,
} from "src/entities/contact";
import { getApiErrorMessage } from "src/shared/api/getApiErrorMessage";

export function GroupPage() {
  const { groupId } = useParams<{ groupId: string }>();
  const dispatch = useAppDispatch();

  const {
    isLoading: contactsLoading,
    error: contactsError,
    refetch,
  } = useGetContactsQuery();
  const contactsErrorMessage = getApiErrorMessage(contactsError);

  const group = useAppSelector((state) =>
    groupId ? selectGroupById(state, groupId) : undefined,
  );

  const contacts = useAppSelector(selectAllContacts);

  const groupsLoading = useAppSelector(selectGroupsLoading);
  const groupsError = useAppSelector(selectGroupsError);

  if (groupsLoading || contactsLoading) {
    return <Alert variant="info">Загрузка данных группы...</Alert>;
  }

  if (groupsError) {
    return (
      <div>
        <Alert variant="danger">Ошибка загрузки групп: {groupsError}</Alert>
        <button type="button" onClick={() => dispatch(loadGroups())}>
          Повторить
        </button>
      </div>
    );
  }

  if (contactsErrorMessage) {
    return (
      <div>
        <Alert variant="danger">
          Ошибка загрузки контактов: {contactsErrorMessage}
        </Alert>
        <button type="button" onClick={() => refetch()}>
          Повторить
        </button>
      </div>
    );
  }

  if (!group) {
    return <Alert variant="warning">Группа не найдена</Alert>;
  }

  const allowedIds = new Set(group.contactIds);
  const groupContacts = contacts.filter((c) => allowedIds.has(c.id));

  return (
    <Row xxl={1} className="g-4">
      <Col>
        <GroupContactsCard groupContacts={group} />
      </Col>

      <Col>
        {groupContacts.length === 0 ? (
          <Alert variant="secondary">В группе нет контактов</Alert>
        ) : (
          <Row xxl={4} className="g-4">
            {groupContacts.map((contact) => (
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
}
