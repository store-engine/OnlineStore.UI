import React, { useEffect } from "react";
import { Field, FieldType, PageSizes } from "../../../hooks/types";
import useOrders from "./hooks/useOrders";
// import { useToast } from "../../../component/Notification/ToastContext";
// import { ToastType } from "../../../component/Notification/ToastType";
import TableContent from "../../../component/Table/TableContent";
import PaginationContainer from "../../../component/Pagination/PaginationContainer";

const MngOrders: React.FC<{ shops: string[] }> = ({ shops }) => {
  // const { showToast } = useToast();

  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(PageSizes[0]);
  const [totalCount, setTotalCount] = React.useState(0);

  const { data, loading } = useOrders(
    (page - 1) * pageSize,
    pageSize,
    shops
  );

  useEffect(() => {
    if (data) {
      // if (data.orders === null) {
      //   showToast({
      //     message: "You do not have permission to view this page.111", // Change the message
      //     header: "Permission Denied", // Change the header
      //     type: ToastType.ERROR,
      //   });
      // }

      setTotalCount(data.orders?.totalCount);
    }
  }, [data]);

  const columns = [
    // { fieldName: { name: "" }, field: "", type: FieldType.CHECKBOX },
    {
      fieldName: {
        name: "Shop name",
        link: "/mng/order/:shopName/:id",
        // dynamicValue: "id",
        dynamicValues: ["shopName", "id"],
      },
      field: "shopName",
      type: FieldType.LINK,
    },
    {
      fieldName: { name: "State" },
      field: "state",
      type: FieldType.TEXT,
    },
    {
      fieldName: { name: "" },
      field: "createdAt",
      type: FieldType.TEXT,
    },
    {
      fieldName: { name: "Product Count" },
      field: "productCount",
      type: FieldType.NUMBER,
    },
  ] as Field[];

  return (
    <>
      {loading && <p>Loading...</p>}
      {!loading && data?.orders && (
        <TableContent
          items={data.orders.items}
          columns={columns}
          //   selectItems={selectItems}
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

export default MngOrders;
