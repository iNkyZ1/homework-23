import React from "react";
import { useParams } from "react-router-dom";
import { Col, Row, Alert } from "react-bootstrap";

import { useAppSelector } from "src/app/store/hooks";

import { FavoriteToggleButton } from "src/features/favorites";

import {
  selectGroupById,
  GroupContactsCard,
  useGetGroupsQuery,
} from "src/entities/group";

import {
  selectAllContacts,
  useGetContactsQuery,
  ContactCard,
} from "src/entities/contact";

import { getApiErrorMessage } from "src/shared/api/getApiErrorMessage";

export function GroupPage() {
  const { groupId } = useParams<{ groupId: string }>();

  const {
    isLoading: groupsLoading,
    error: groupsError,
    refetch: refetchGroups,
  } = useGetGroupsQuery();

  const {
    isLoading: contactsLoading,
    error: contactsError,
    refetch: refetchContacts,
  } = useGetContactsQuery();

  const groupsErrorMessage = getApiErrorMessage(groupsError);
  const contactsErrorMessage = getApiErrorMessage(contactsError);

  const group = useAppSelector((state) =>
    groupId ? selectGroupById(state, groupId) : undefined,
  );
  const contacts = useAppSelector(selectAllContacts);

  if (groupsLoading || contactsLoading) {
    return <Alert variant="info">Загрузка данных группы...</Alert>;
  }

  if (groupsErrorMessage) {
    return (
      <div>
        <Alert variant="danger">
          Ошибка загрузки групп: {groupsErrorMessage}
        </Alert>
        <button type="button" onClick={() => refetchGroups()}>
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
        <button type="button" onClick={() => refetchContacts()}>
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
