import React, { useEffect, useState } from "react";
import useAllProducts from "./hooks/useAllProducts";
import { useToast } from "../../../component/Notification/ToastContext";
import { ToastType } from "../../../component/Notification/ToastType";
import PaginationContainer from "../../../component/Pagination/PaginationContainer";
import TableContent from "../../../component/Table/TableContent";
import {
  PageSizes,
  PageViewType,
  SortDirection,
  ViewSize,
} from "../../../hooks/types";
import CreateProductModal from "./CreateProductModal";
import { Row, Col, Button } from "react-bootstrap";
import TableMenu from "../../../component/TableMenu/TableMenu";
import { btnMenu } from "../MngStyle";
import { ArrowClockwise } from "react-bootstrap-icons";
import SortComponent from "../../../component/Sorting/SortComponent";
import { fields } from "./AllProductFields";
import { showErrorToast } from "./ErrorToasters";
import PageView from "../../../component/PageView/PageView";
// import GridContent from "../../../component/Grid/GridMngProducts";
import useDeleteProducts from "./hooks/useDeleteProducts";
import useSetVisibilityProducts from "./hooks/useSetVisibilityProducts";
import { ProductState } from "./hooks/types";
import GridMngProducts from "../../../component/Grid/GridMngProducts";

// type ProductState = {
//   page: number;
//   pageSize: number;
//   selectedSort: {
//     field: string;
//     direction: SortDirection;
//   };
//   view: {
//     viewSize: ViewSize;
//     viewType: PageViewType;
//   };
// };

const MngProducts: React.FC<React.PropsWithChildren<{ shopName: string }>> = ({
  shopName,
}) => {
  const { showToast } = useToast();

  const productState: ProductState = localStorage.getItem("productState")
    ? JSON.parse(localStorage.getItem("productState") ?? "")
    : null;

  const [page, setPage] = React.useState(productState ? productState.page : 1);
  const [pageSize, setPageSize] = React.useState(
    productState ? productState.pageSize : PageSizes[0]
  );
  const [totalCount, setTotalCount] = React.useState(0);
  const [show, setShow] = useState(false);
  const [selectedSort, setSelectedSort] = useState(
    productState
      ? productState.selectedSort
      : {
          field: "name",
          direction: SortDirection.ASC,
        }
  );
  const [view, setView] = useState(
    productState
      ? productState.view
      : { viewSize: ViewSize.MEDIUM, viewType: PageViewType.TABLE }
  );
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    localStorage.setItem(
      "productState",
      JSON.stringify({ page, pageSize, selectedSort, view })
    );
  }, [page, pageSize, selectedSort, view]);

  const [selectedItems, setSelectedItems] = React.useState<string[]>([]);

  const getOrder = () => {
    return JSON.parse(
      `[{ "${selectedSort.field}": "${selectedSort.direction}" }]`
    );
  };

  const { 
    data, 
    error, 
    // loading, 
    refetch } = useAllProducts(
    (page - 1) * pageSize,
    pageSize,
    shopName,
    getOrder()
  );

  const [deleteProducts] = useDeleteProducts(selectedItems);
  const [setVisibilityProducts] = useSetVisibilityProducts(selectedItems, true);

  useEffect(() => {
    if (!show) {
      refetch();
    }
  }, [show]);

  useEffect(() => {
    if (data) {
      if (data.allProducts) {
        setTotalCount(data.allProducts?.totalCount);
        setItems(data.allProducts?.items);
      }
    }
  }, [data]);

  useEffect(() => {
    if (error) {
    }
  }, [error]);

  const deleteProductHandler = async () => {
    const response = await deleteProducts({
      variables: { ids: selectedItems },
    });

    if (response.errors) {
      showErrorToast(response.errors);
    } else {
      if (response.data?.deleteProducts.result) {
        showToast({
          message: `Products deleted successfully!`,
          header: "Products deleting success",
          type: ToastType.SUCCESS,
        });
      }
      refetch();
    }
  };

  const selectItems = (selected: any) => {
    setSelectedItems(selected);
  };

  const setVisibility = async (isPublic: boolean) => {
    if (selectedItems.length > 0) {
      const response = await setVisibilityProducts({
        variables: { ids: selectedItems, isPublic },
      });

      if (response.errors) {
        showErrorToast(response.errors);
      } else {
        if (response.data?.setVisibilityProducts.result) {
          showToast({
            message: `Product visibility changed successfully!`,
            header: "Product visibility changing success",
            type: ToastType.SUCCESS,
          });
        }
        refetch();
      }
    }
  };

  return (
    <>
      <Row>
        <Col md={{ span: 3, offset: 0 }}>
          <CreateProductModal
            show={show}
            setShow={setShow}
            shopName={shopName}
          />
        </Col>
        <Col md={{ span: 4, offset: 1 }}>
          <SortComponent
            fields={fields}
            selectedSort={selectedSort}
            setSelectedSort={setSelectedSort}
          />
        </Col>
        <Col md={{ span: 4, offset: 0 }}>
          <PageView view={view} setView={setView} />
        </Col>
      </Row>
      <Row>
        <Col md={{ span: 3, offset: 0 }}>
          <Button style={btnMenu} onClick={() => refetch()}>
            <ArrowClockwise color="#DDE1E7" size={30} />
          </Button>
        </Col>
        <Col md={{ span: 1, offset: 6 }}>
          {selectedItems.length > 0 ? (
            <TableMenu
              onDelete={() => deleteProductHandler()}
              onHide={() => {
                setVisibility(false);
              }}
              onPublic={() => {
                setVisibility(true);
              }}
            />
          ) : (
            <></>
          )}
        </Col>
      </Row>
      <hr />
      {view.viewType === PageViewType.TABLE ? (
        <TableContent
          items={items}
          // items={data.allProducts.items}
          columns={fields}
          selectItems={selectItems}
          contentSize={view.viewSize}
        />
      ) : (
        <GridMngProducts
          items={items}
          fields={fields}
          selectItems={selectItems}
          contentSize={view.viewSize}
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

export default MngProducts;
