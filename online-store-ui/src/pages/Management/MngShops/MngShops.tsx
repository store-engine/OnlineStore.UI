import React, { useEffect, useState } from "react";
import { useToast } from "../../../component/Notification/ToastContext";
import useAllShops from "./hooks/useAllShops";
import { ToastType } from "../../../component/Notification/ToastType";
import { Field, FieldType, PageSizes } from "../../../hooks/types";
import PaginationContainer from "../../../component/Pagination/PaginationContainer";
import TableContent from "../../../component/Table/TableContent";
import CreateShopModal from "./CreateShopModal";
import { Button, Col, Row } from "react-bootstrap";
import TableMenu from "../../../component/TableMenu/TableMenu";
import ShopUsersModal from "./ShopUsersModal";
import { btnMenu } from "../MngStyle";
import { ArrowClockwise } from "react-bootstrap-icons";
import useSetVisibilityShops from "./hooks/useSetVisibilityShops";
import useDeleteShops from "./hooks/useDeleteShops";
import { showErrorToast } from "./ErrorToasters";
import EditShopModal from "./EditShopModal";

const MngShops: React.FC = () => {
  const { showToast } = useToast();
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(PageSizes[0]);
  const [totalCount, setTotalCount] = React.useState(0);
  const [show, setShow] = useState(false);
  const [selected, setSelected] = React.useState<string[]>([]);
  const [showAddUser, setShowAddUser] = useState(false);
  const [showEditUser, setShowEditUser] = useState(false);

  const { data, error, loading, refetch } = useAllShops(
    (page - 1) * pageSize,
    pageSize
  );

  const [setVisibilityShops] = useSetVisibilityShops(selected, true);
  const [deleteShops] = useDeleteShops(selected);

  useEffect(() => {
    // console.log(show);
    
    if (!show) {
      refetch();
    }
  }, [show]);

  useEffect(() => {
    if (!showAddUser) {
      refetch();
    }
  }, [showAddUser]);

  useEffect(() => {
    if (!showEditUser) {
      refetch();
    }
  }, [showEditUser]);

  useEffect(() => {
    if (data) {
      // if (data?.allShops === null) {
      //   showToast({
      //     message: "You do not have permission to view this page.",
      //     header: "Permission Denied",
      //     type: ToastType.ERROR,
      //   });
      // }

      setTotalCount(data?.allShops ? data.allShops.totalCount : 0);
    }
  }, [data]);

  useEffect(() => {
    if (error) {
      console.log("Error fetching shops:", error);
      
      // showErrorToast(error);
    }
  }, [error]);

  const columns = [
    // { name: "", field: "", type: FieldType.EMPTY },
    { fieldName: { name: "" }, field: "", type: FieldType.CHECKBOX },
    { fieldName: { name: "Name" }, field: "name", type: FieldType.TEXT },
    {
      fieldName: { name: "Description" },
      field: "description",
      type: FieldType.TEXT,
    },
    {
      fieldName: { name: "Email" },
      field: "ownerEmail",
      type: FieldType.TEXT,
    },
    {
      fieldName: { name: "Owner" },
      field: "isOwner",
      type: FieldType.BOOLEAN,
    },
    {
      fieldName: { name: "Public" },
      field: "isPublic",
      type: FieldType.BOOLEAN,
    },
    {
      fieldName: { name: "Deleted" },
      field: "isDeleted",
      type: FieldType.BOOLEAN,
    },
  ] as Field[];

  const selectItems = (selected: any) => {
    setSelected(selected);
  };

  const setVisibility = async (isPublic: boolean) => {
    if (selected.length > 0) {
      const response = await setVisibilityShops({
        variables: { ids: selected, isPublic },
      });

      if (response.errors) {
        showErrorToast(response.errors);
      } else {
        if (response.data?.setShopsVisibility.result) {
          showToast({
            message: `Shops visibility changed successfully!`,
            header: "Shops visibility changing success",
            type: ToastType.SUCCESS,
          });
        }
        refetch();
      }
    }
  };

  const deleteShopsHandler = async () => {
    const response = await deleteShops({
      variables: { ids: selected },
    });

    if (response.errors) {
      showErrorToast(response.errors);
    } else {
      if (response.data?.deleteShops.result) {
        showToast({
          message: `Shops deleted successfully!`,
          header: "Shops deleting success",
          type: ToastType.SUCCESS,
        });
      }
      refetch();
    }
  };

  const renderAddUser = () => {
    if (selected.length !== 1) return null;
    const shopName =
      data?.allShops.items?.find((x: any) => x.id === selected[0])?.name || ""; // Add a default value for shopName
    return (
      <ShopUsersModal
        show={showAddUser}
        setShow={setShowAddUser}
        shopName={shopName}
      />
    );
  };

  const renderEditUser = () => {
    if (selected.length !== 1) return null;
    const shop =
      data?.allShops.items?.find((x: any) => x.id === selected[0]); // Add a default value for shopName
    return (
      <EditShopModal
        show={showEditUser}
        setShow={setShowEditUser}
        shopName={shop?.name || ""}
        description={shop?.description || ""}
      />
    );
  };

  return (
    <>
      {renderAddUser()}
      {renderEditUser()}
      <Row>
        <Col md={{ span: 4, offset: 0 }}>
          <CreateShopModal show={show} setShow={setShow} />{" "}
          <Button style={btnMenu} onClick={() => refetch()}>
            <ArrowClockwise color="#DDE1E7" size={30} />
          </Button>
        </Col>
        {selected.length > 0 ? (
          <Col md={{ span: 2, offset: 4 }}>
            <TableMenu
              onDelete={deleteShopsHandler}
              onHide={() => setVisibility(false)}
              onPublic={() => setVisibility(true)}
            />
          </Col>
        ) : (
          <></>
        )}
        {selected.length === 1 ? (
          <Col md={{ span: 1, offset: 0 }}>
            <TableMenu
              onShare={() => setShowAddUser(true)}
              onEdit={() => setShowEditUser(true)}
            />
          </Col>
        ) : (
          <></>
        )}
      </Row>
      <hr />
      {loading && <p>Loading...</p>}
      {!loading && data?.allShops && (
        <TableContent
          items={data.allShops.items}
          columns={columns}
          selectItems={selectItems}
        />
      )}
      <hr />
      <PaginationContainer
        currentPage={page}
        pageSize={pageSize}
        totalCount={totalCount}
        pageSizes={PageSizes}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
      />
    </>
  );
};

export default MngShops;
