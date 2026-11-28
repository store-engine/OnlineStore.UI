// import { useToast } from "../../component/Notification/ToastContext";
import { CartProduct, ProductState } from "../Management/MngProducts/hooks/types";
import React, { useEffect, useState } from "react";
import {
  PageSizes,
  PageViewType,
  SortDirection,
  ViewSize,
} from "../../hooks/types";
import useProducts from "./hooks/useProducts";
import { Col, Form, ListGroup, Row } from "react-bootstrap";
import SortComponent from "../../component/Sorting/SortComponent";
import PageView from "../../component/PageView/PageView";
// import { ArrowClockwise } from "react-bootstrap-icons";
import TableContent from "../../component/Table/TableContent";
import { fields } from "./ProductFields";
import PaginationContainer from "../../component/Pagination/PaginationContainer";
// import { btnMenu } from "../Management/MngStyle";
import GridProducts from "../../component/Grid/GridProducts";
import { filterGroup } from "./ProductStyle";
import useShops from "./hooks/useShops";
import useImages from "./hooks/useImages";

const Products: React.FC = () => {
  // const { showToast } = useToast();

  const productState: ProductState = localStorage.getItem("productState")
    ? JSON.parse(localStorage.getItem("productState") ?? "")
    : null;

  const selectedroducts: CartProduct[] = localStorage.getItem("cartList") ? JSON.parse(localStorage.getItem("cartList") ?? "") : [];

  const [page, setPage] = React.useState(productState ? productState.page : 1);
  const [pageSize, setPageSize] = React.useState(
    productState ? productState.pageSize : PageSizes[0]
  );
  const [totalCount, setTotalCount] = React.useState(0);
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
  const [shops, setShops] = useState<any[]>([]);
  const [images, setImages] = useState<any[]>([] as any[]);
  const [selectedShops, setSelectedShops] = useState<any[]>([]);
  const [cartList, setCartList] = useState<CartProduct[]>(selectedroducts);
  const [cartCount, setCartCount] = useState<number>(0);

  useEffect(() => {
    localStorage.setItem(
      "cartList",
      JSON.stringify(cartList)
    );
  }, [cartList, cartCount]);


  useEffect(() => {
    localStorage.setItem(
      "productState",
      JSON.stringify({ page, pageSize, selectedSort, view })
    );
  }, [page, pageSize, selectedSort, view]);

  const getOrder = () => {
    return JSON.parse(
      `[{ "${selectedSort.field}": "${selectedSort.direction}" }]`
    );
  };

  const getSelectedShopsString = () => {
    return selectedShops.map((shop) => `"${shop}"`).join(", ");
  };
  
  const getWhere = () => {
    if (selectedShops.length !== 0) {
      return JSON.parse(`{ "shopName": { "in": [${getSelectedShopsString()}] } }`);
    } else {
      return null;
    }
  }

  const { data, refetch } = useProducts(
      (page - 1) * pageSize,
      pageSize,
      getOrder(),
      getWhere()
  );

  const { data: imagesResponse, refetch: refetchImage } = useImages(items.map((item) => item.id));

  const {
    data: shopsData,
    // error: shopsError,
    loading: shopsLoading,
  } = useShops(0, 100);

  useEffect(() => {
    if (shopsData) {
      if (shopsData.shops) {
        setShops(shopsData.shops?.items);
      }
    }
  }, [shopsData]);

  useEffect(() => {
    if (data) {
      if (data.products) {
        setTotalCount(data.products?.totalCount);
        setItems(data.products?.items);
      }
      // console.log(data.products?.items.map((item) => item.shopName));
    }
  }, [data]);

  useEffect(() => {
    refetchImage();    
  }, [items]);

  useEffect(() => {
    if (imagesResponse) {
      if (imagesResponse.photos) {
        setImages(imagesResponse.photos);
      }
    }
  }, [imagesResponse]);

  useEffect(() => {
    if (selectedShops.length !== 0) {
      refetch(selectedShops);
    } else {
      refetch();
    }
    console.log(getWhere());
    
  }, [selectedShops]);

  const viewShops = () => {
    return shops.map((shop) => {
      return (
        <ListGroup.Item id={`item-${shop.id}`} key={shop.id}>
          <Form.Check
            inline
            label={shop.name}
            name={shop.name}
            type="checkbox"
            id={shop.id}
            key={shop.id}
            checked={selectedShops.includes(shop.name)}
            onChange={() => selectShopHandler(shop.name)}
          />
        </ListGroup.Item>
      );
    });
  };

  const selectShopHandler = (name: any) => {
    if (selectedShops.includes(name)) {
      setSelectedShops(selectedShops.filter((shop) => shop !== name));
    } else {
      setSelectedShops(selectedShops.concat(name));
    }    
  }

  const addToCart = (item: { id: string, name: string, price: string }) => {
    if (cartList.some((product) => product.id === item.id)) {
      const index = cartList.findIndex((product) => product.id === item.id);
      cartList[index].count += 1;
      setCartList(cartList);
    } else {
      setCartList(cartList.concat({...item, count: 1}));
    }

    const count = cartList.reduce((acc, product) => acc + product.count, 0);

    setCartCount(count);
    // setCartCount(cartCount + 1);

    // setCartList(cartList.concat(item));
    // if (cartList.includes(item)) {
    //   setCartList(cartList.filter((product) => product !== item));
    // } else {
    //   setCartList(cartList.concat(item));
    // }
  };

  return (
    <>
      <Row>
        <Col md={{ span: 3, offset: 0 }}>
          <br />
        </Col>
      </Row>
      <Row>
        <Col md={{ span: 3, offset: 0 }}></Col>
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
          {/* <Button style={btnMenu} onClick={() => refetch()}>
            <ArrowClockwise color="#DDE1E7" size={30} />
          </Button> */}
        </Col>
        <Col md={{ span: 1, offset: 6 }}></Col>
      </Row>
      <hr />
      <Row>
        <Col md={{ span: 2, offset: 0 }}>
          <Row>
            <h3>Shops</h3>
            <ListGroup style={filterGroup}>
              {shopsLoading ? (
                <ListGroup.Item>Loading...</ListGroup.Item>
              ) : (
                viewShops()
              )}
            </ListGroup>
            {/* <Col md={{ span: 10, offset: 0 }}></Col> */}
          </Row>
          {/* <Row>
            <hr />
            <h3>Categories</h3>
            <ListGroup>
              <ListGroup.Item>Cras justo odio</ListGroup.Item>
              <ListGroup.Item>Dapibus ac facilisis in</ListGroup.Item>
              <ListGroup.Item>Morbi leo risus</ListGroup.Item>
              <ListGroup.Item>Porta ac consectetur ac</ListGroup.Item>
              <ListGroup.Item>Vestibulum at eros</ListGroup.Item>
            </ListGroup>
          </Row>
          <Row>
            <hr />
            <h3>Sub Categories</h3>
            <ListGroup>
              <ListGroup.Item>Cras justo odio</ListGroup.Item>
              <ListGroup.Item>Dapibus ac facilisis in</ListGroup.Item>
              <ListGroup.Item>Morbi leo risus</ListGroup.Item>
              <ListGroup.Item>Porta ac consectetur ac</ListGroup.Item>
              <ListGroup.Item>Vestibulum at eros</ListGroup.Item>
            </ListGroup>
          </Row> */}
        </Col>
        <Col md={{ span: 10, offset: 0 }}>
          {view.viewType === PageViewType.TABLE ? (
            <TableContent
              items={items}
              images={images}
              // items={data.allProducts.items}
              columns={fields}
              contentSize={view.viewSize}
            />
          ) : (
            <GridProducts
              items={items}
              images={images}
              fields={fields}
              contentSize={view.viewSize}
              addToCart={(item) =>
                addToCart({
                  id: String(item.id ?? ""),
                  name: String(item.name ?? ""),
                  price: String(item.price ?? "0"),
                })
              }
            />
          )}
        </Col>
      </Row>
      {/* {view.viewType === PageViewType.TABLE ? (
        <TableContent
          items={items}
          // items={data.allProducts.items}
          columns={fields}
          contentSize={view.viewSize}
        />
      ) : (
        <GridProducts
          items={items}
          fields={fields}
          contentSize={view.viewSize}
        />
      )} */}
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

export default Products;
