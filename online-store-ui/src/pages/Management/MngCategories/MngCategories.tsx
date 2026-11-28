import React, { useEffect, useState } from "react";
import { useToast } from "../../../component/Notification/ToastContext";
import { ToastType } from "../../../component/Notification/ToastType";
import { CustomGraphError } from "../../../services/Error/CustomGraphError";
import useAllCategories from "./hooks/useAllCategories";
import { Button, Col, Container, Row } from "react-bootstrap";
import PaginationContainer from "../../../component/Pagination/PaginationContainer";
import { Field, FieldType, PageSizes } from "../../../hooks/types";
import CreateCategoryModal from "./CreateCategoryModal";
import UpdateCategoryModal from "./UpdateCategoryModal";
import UpdateSubCategoryModal from "./UpdateSubCategoryModal";
import { btnMenu } from "../MngStyle";
import { ArrowRepeat } from "react-bootstrap-icons";
import FolderViewCategory from "../../../component/Folder/FolderViewCategory";
import CreateSubCategoryModal from "./CreateSubCategoryModal";
import TableMenu from "../../../component/TableMenu/TableMenu";
import useSetVisibilityCategory from "./hooks/useSetVisibilityCategory";
import useSetVisibilitySubCategory from "./hooks/useSetVisibilitySubCategory";
import useDeleteCategories from "./hooks/useDeleteCategories";
import useDeleteSubCategories from "./hooks/useDeleteSubCategories";

const MngCategories: React.FC = () => {
  const { showToast } = useToast();
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(PageSizes[0]);
  const [totalCount, setTotalCount] = React.useState(0);
  const [show, setShow] = useState(false);
  const [showUpdate, setShowUpdate] = useState(false);
  const [updateCategoryData, setUpdateCategoryData] = useState({
    id: "",
    name: "",
    description: "",
  });
  const [showUpdateSubCategory, setShowUpdateSubCategory] = useState(false);
  const [updateSubCategoryData, setUpdateSubCategoryData] = useState({
    id: "",
    name: "",
    description: "",
    categoryName: "",
  });

  const [items, setItems] = useState<any[]>([]);
  const [selectedItems, setSelectedItems] = React.useState<string[]>([]);
  const [selectedSubItems, setSelectedSubItems] = React.useState<string[]>([]);
  const [showAddSubCategory, setShowAddSubCategory] = useState({
    show: false,
    id: "",
    name: "",
  });

  const { data, error, refetch } = useAllCategories(
    (page - 1) * pageSize,
    pageSize
  );

  const [setVisibilityCategory] = useSetVisibilityCategory(selectedItems, true);
  const [setVisibilitySubCategory] = useSetVisibilitySubCategory(selectedSubItems, true);
  const [deleteCategories] = useDeleteCategories(selectedItems);
  const [deleteSubCategories] = useDeleteSubCategories(selectedSubItems);

  useEffect(() => {
    if (!show) {
      refetch();
    }
  }, [show]);

  useEffect(() => {
    if (!showAddSubCategory.show) {
      refetch();
    }
  }, [showAddSubCategory.show]);

  useEffect(() => {
    if (!showUpdate) {
      refetch();
    }
  }, [showUpdate]);

  useEffect(() => {
    if (!showUpdateSubCategory) {
      refetch();
    }
  }, [showUpdateSubCategory]);

  useEffect(() => {
    if (!error && data) {
      setTotalCount(data.allCategories.totalCount);
      setItems(data.allCategories.items);
    }
  }, [data]);

  useEffect(() => {
    if (error) {
      showErrorToast(error);
    }
  }, [error]);

  const onAddSubCategory = (item: { id: string; name: string }) => {
    setShowAddSubCategory({ show: true, id: item.id, name: item.name });
  };

  const onUpdateCategory = () => {
    if (selectedItems.length === 1) {
      const categoryToUpdate = items.find(item => item.id === selectedItems[0]);
      if (categoryToUpdate) {
        setUpdateCategoryData({
          id: categoryToUpdate.id,
          name: categoryToUpdate.name,
          description: categoryToUpdate.description,
        });
        setShowUpdate(true);
      }
    }
  };

  const onUpdateSubCategory = () => {
    if (selectedSubItems.length === 1 && selectedItems.length === 1) {
      const category = items.find(item => item.id === selectedItems[0]);
      const subCategoryToUpdate = category?.subCategories?.find((subCat: any) => subCat.id === selectedSubItems[0]);
      if (subCategoryToUpdate && category) {
        setUpdateSubCategoryData({
          id: subCategoryToUpdate.id,
          name: subCategoryToUpdate.name,
          description: subCategoryToUpdate.description || "",
          categoryName: category.name,
        });
        setShowUpdateSubCategory(true);
      }
    }
  };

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
    { fieldName: { name: "" }, field: "", type: FieldType.EMPTY },
    { fieldName: { name: "Name" }, field: "name", type: FieldType.TEXT },
    {
      fieldName: { name: "Description" },
      field: "description",
      type: FieldType.TEXT,
    },
    {
      fieldName: { name: "Deleted" },
      field: "isDeleted",
      type: FieldType.BOOLEAN,
    },
    {
      fieldName: { name: "Public" },
      field: "isPublic",
      type: FieldType.BOOLEAN,
    },
  ] as Field[];

  const hasAccess = () => {
    return (
      JSON.parse(localStorage.getItem("roles") ?? "").filter(
        (role: string) => role === "Admin" || role === "Manager"
      ).length > 0
    );
  };

  const setVisibility = async (isPublic: boolean) => {

    if (selectedItems.length > 0) {
      const response = await setVisibilityCategory({ variables: { ids: selectedItems, isPublic } });

      if (response.errors) {
        showErrorToast(response.errors);
      } else {
        if (response.data?.setVisibilityCategories.result) {
          showToast({
            message: `Category visibility changed successfully!`,
            header: "Category visibility changing success",
            type: ToastType.SUCCESS,
          });
        }
        refetch();
      }
    }

    if (selectedSubItems.length > 0) {
      const responseSubCategory = await setVisibilitySubCategory({ variables: { ids: selectedSubItems, isPublic } });

      if (responseSubCategory.errors) {
        showErrorToast(responseSubCategory.errors);
      } else {
        if (responseSubCategory.data?.setVisibilitySubCategories.result) {
          showToast({
            message: `SubCategory visibility changed successfully!`,
            header: "SubCategory visibility changing success",
            type: ToastType.SUCCESS,
          });
        }
        refetch();
      }
    }
  }

  const onDelete = async () => {
    if (selectedSubItems.length > 0) {
      var response = await deleteSubCategories({ variables: { ids: selectedSubItems } });

      if (response.errors) {
        showErrorToast(response.errors);
      } else {
        if (response.data?.deleteSubCategories.result) {
          showToast({
            message: `SubCategories deleted successfully!`,
            header: "SubCategory deleting success",
            type: ToastType.SUCCESS,
          });

          if (selectedItems.length > 0) {
            var response = await deleteCategories({ variables: { ids: selectedItems } });

            if (response.errors) {
              showErrorToast(response.errors);
            } else {
              if (response.data?.deleteCategories.result) {
                showToast({
                  message: `Categories deleted successfully!`,
                  header: "Category deleting success",
                  type: ToastType.SUCCESS,
                });
              }
            }
          }

        }
        refetch();
      }
    }
    else if (selectedSubItems.length == 0 && selectedItems.length > 0) {
      var response = await deleteCategories({ variables: { ids: selectedItems } });

      if (response.errors) {
        showErrorToast(response.errors);
      } else {
        if (response.data?.deleteCategories.result) {
          showToast({
            message: `Categories deleted successfully!`,
            header: "Category deleting success",
            type: ToastType.SUCCESS,
          });
        }
        refetch();
      }
    }

  }

  return (
    <>
      {!hasAccess() ? (
        <h1>Permission Denied</h1>
      ) : (
        <>
          <Container>
            <Row>
              <Col md={4}>
                <CreateCategoryModal show={show} setShow={setShow} />{" "}
                <CreateSubCategoryModal
                  showState={showAddSubCategory}
                  setShow={setShowAddSubCategory}
                />
                <UpdateCategoryModal
                  show={showUpdate}
                  setShow={setShowUpdate}
                  categoryId={updateCategoryData.id}
                  currentName={updateCategoryData.name}
                  currentDescription={updateCategoryData.description}
                />
                <UpdateSubCategoryModal
                  show={showUpdateSubCategory}
                  setShow={setShowUpdateSubCategory}
                  subCategoryId={updateSubCategoryData.id}
                  currentName={updateSubCategoryData.name}
                  currentDescription={updateSubCategoryData.description}
                  categoryName={updateSubCategoryData.categoryName}
                />
                <Button style={btnMenu} onClick={() => refetch()}>
                  <ArrowRepeat color="#DDE1E7" size={30} />
                </Button>
              </Col>
              {
              selectedItems.length > 0 || selectedSubItems.length > 0 ? 
              (
            <Col md={{ span: 4, offset: 4 }}>
              <TableMenu
                onEdit={
                  selectedItems.length === 1 && selectedSubItems.length === 0 
                    ? onUpdateCategory 
                    : selectedItems.length === 1 && selectedSubItems.length === 1 
                    ? onUpdateSubCategory 
                    : undefined
                }
                onDelete={() => onDelete()}
                onHide={() => setVisibility(false)}
                onPublic={() => setVisibility(true)}
              />
            </Col>
          ) : (
            <></>
          )}
            </Row>
          </Container>

          <hr />
 
          <FolderViewCategory
            items={items}
            fields={columns}
            selectItems={setSelectedItems}
            selectSubItems={setSelectedSubItems}
            addSubItem={onAddSubCategory}
          />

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

export default MngCategories;
