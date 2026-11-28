import React, { useEffect, useState } from "react";
import { useToast } from "../../../component/Notification/ToastContext";
import useAllUsers from "./hooks/useAllUsers";
import { ToastType } from "../../../component/Notification/ToastType";
import { CustomGraphError } from "../../../services/Error/CustomGraphError";
import { Field, FieldType, PageSizes } from "../../../hooks/types";
// import { Button, Col, Container, Row } from "react-bootstrap";
import PaginationContainer from "../../../component/Pagination/PaginationContainer";
import TableContent from "../../../component/Table/TableContent";
import { Col, Row } from "react-bootstrap";
import TableMenu from "../../../component/TableMenu/TableMenu";
import useAddMngRoleFromUser from "./hooks/useAddMngRoleFromUser";
import useRemoveMngRoleFromUser from "./hooks/useRemoveMngRoleFromUser";

const MngUsers: React.FC = () => {
  const { showToast } = useToast();
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(PageSizes[0]);
  const [totalCount, setTotalCount] = React.useState(0);
  const [items, setItems] = useState<any[]>([]);
  const [selectedItems, setSelectedItems] = React.useState<string[]>([]);

  const { data, error, refetch } = useAllUsers((page - 1) * pageSize, pageSize);
  
  const [ addMngRoleToUsers ] = useAddMngRoleFromUser(selectedItems[0]);
  const [ removeMngRoleFromUsers ] = useRemoveMngRoleFromUser(selectedItems[0]);

  useEffect(() => {
    if (data) {
      if (data?.users === null) {
        showToast({
          message: "You do not have permission to view this page.",
          header: "Permission Denied",
          type: ToastType.ERROR,
        });
      }

      setTotalCount(data?.users ? data.users.totalCount : 0);
      setItems(data?.users ? data.users.items : []);
    }
  }, [data]);

  useEffect(() => {
    if (error) {
      showErrorToast(error);
    }
  }, [error]);

  function showErrorToast(inputErrors: any) {
    const errors = inputErrors as CustomGraphError;

    if (errors?.graphQLErrors[0]?.extensions.code === "AUTH_NOT_AUTHORIZED") {
      showToast({
        message:
          "You are not authorized to perform this action. Please log in.",
        header: "Auth Error",
        type: ToastType.WARNING,
      });
    }
    if (errors?.graphQLErrors[0]?.extensions.code === "HC0007") {
      showToast({
        message: "Unexpected Execution Error. Please try again later.",
        header: "Unexpected Execution Error",
        type: ToastType.ERROR,
      });
    }
    if (inputErrors.networkError) {
      showToast({
        message: "An error occurred. Please try again later.",
        header: "Error",
        type: ToastType.ERROR,
      });
    }
  }

  const columns = [
    { fieldName: { name: "" }, field: "", type: FieldType.CHECKBOX },
    {
      fieldName: { name: "UserName" },
      field: "userName",
      type: FieldType.TEXT,
    },
    { fieldName: { name: "Email" }, field: "email", type: FieldType.TEXT },
    {
      fieldName: { name: "Email Confirmed" },
      field: "emailConfirmed",
      type: FieldType.BOOLEAN,
    },
    { fieldName: { name: "Role" }, field: "role", type: FieldType.TEXT },
  ] as Field[];

  const hasAccess = () => {
    return (
      JSON.parse(localStorage.getItem("roles") ?? "").filter(
        (role: string) => role === "Admin" || role === "Manager"
      ).length > 0
    );
  };

  const setMngRoleHandler = async () => {
    const response = await addMngRoleToUsers({ variables: { itemId: selectedItems[0] } });
   
    if (response.errors) {
      showErrorToast(response.errors);
    } else {
      if (response.data?.addManagerRoleToUser.result) {
        showToast({
          message: `Manager role added successfully!`,
          header: "Manager role adding success",
          type: ToastType.SUCCESS,
        });
      }
      refetch();
    }
  }

  const removeMngRoleHandler = async () => {
    // console.log("Remove Manager Role");
    const response = await removeMngRoleFromUsers({ variables: { itemId: selectedItems[0] } });

    if (response.errors) {
      showErrorToast(response.errors);
    } else {
      if (response.data?.removeManagerRoleFromUser.result) {
        showToast({
          message: `Manager role removed successfully!`,
          header: "Manager role removing success",
          type: ToastType.SUCCESS,
        });
      }
      refetch();
    }
  }

  return (
    <>
      {/* <h1>Manage Users</h1> */}
      {/* <Container>
        <Row>
          <Col md={4}>
            <Button variant="outline-light" href="users/register-user">
              Register new Manager
            </Button>
          </Col>
          <Col md={{ span: 4, offset: 4 }}></Col>
        </Row>
      </Container> */}

      {/* <hr />
      <br /> */}
      {/* {loading && <p>Loading...</p>}
      {!loading && data?.users && (
        <TableContent items={data.users.items} columns={columns} />
      )} */}
      {!hasAccess() ? (
        <h1>Permission Denied</h1>
      ) : (
        <><Row>

        <Col md={{ span: 1, offset: 0 }}>
          {selectedItems.length === 1 ? (
            <TableMenu onAddMngRole={setMngRoleHandler} onRemoveMngRole={removeMngRoleHandler} />
          ) : (
            <></>
          )}
        </Col>
      </Row>
      <hr />
          <TableContent items={items} columns={columns} selectItems={setSelectedItems} />
          <PaginationContainer
            currentPage={page}
            pageSize={pageSize}
            totalCount={totalCount}
            pageSizes={PageSizes}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
          />
        </>
      )}
    </>
  );
};

export default MngUsers;
