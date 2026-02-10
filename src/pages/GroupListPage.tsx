import React, { memo } from "react";
import { Col, Row, Alert } from "react-bootstrap";

import { useAppSelector } from "src/app/store/hooks";

import {
  GroupContactsCard,
  selectAllGroups,
  useGetGroupsQuery,
} from "src/entities/group";
import { getApiErrorMessage } from "src/shared/api/getApiErrorMessage";

export const GroupListPage = memo(() => {
  const { isLoading, error, refetch } = useGetGroupsQuery();
  const errorMessage = getApiErrorMessage(error);

  const groups = useAppSelector(selectAllGroups);

  if (isLoading) {
    return <Alert variant="info">Загрузка групп...</Alert>;
  }

  if (errorMessage) {
    return (
      <div>
        <Alert variant="danger">Ошибка загрузки групп: {errorMessage}</Alert>
        <button type="button" onClick={() => refetch()}>
          Повторить
        </button>
      </div>
    );
  }

  return (
    <Row xxl={4} className="g-4">
      {groups.map((group) => (
        <Col key={group.id}>
          <GroupContactsCard groupContacts={group} />
        </Col>
      ))}
    </Row>
  );
});
