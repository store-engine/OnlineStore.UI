import React, { useEffect } from "react";
import {
  Button,
  // ButtonGroup,
  Col,
  Container,
  Dropdown,
  InputGroup,
  Nav,
  Row,
  Tab,
} from "react-bootstrap";
import MngProducts from "./MngProducts/MngProducts";
import MngDiscounts from "./MngDiscounts";
import MngCategories from "./MngCategories/MngCategories";
import MngShops from "./MngShops/MngShops";
// import { ToastType } from "../../component/Notification/ToastType";
import useAllShops from "./MngShops/hooks/useAllShops";
// import { useToast } from "../../component/Notification/ToastContext";
import {
  btnActive,
  btnInActive,
  dropdownItem,
  dropdownMenu,
  dropdownName,
  dropdownToggle,
  emptyRow,
} from "./MngStyle";
// import { useNavigate } from "react-router-dom";
import { ArrowClockwise } from "react-bootstrap-icons";
import MngUsers from "./MngUsers/MngUsers";
import MngOrders from "./MngOrders/MngOrders";
// import { useNavigate } from "react-router-dom";

type ManagementState = {
  shop: string;
  view: string;
};

const Management: React.FC = () => {
  const mngState: ManagementState = localStorage.getItem("managementState")
    ? JSON.parse(localStorage.getItem("managementState") ?? "")
    : null;

  // const navigate = useNavigate();

  const [view, setView] = React.useState<string>(
    mngState ? mngState.view : "shop"
  );
  const [shop, setShop] = React.useState<string>(
    mngState ? mngState.shop : "Select Shop"
  );
  // const { showToast } = useToast();
  // const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("managementState", JSON.stringify({ view, shop }));
  }, [view, shop]);

  const { data, refetch } = useAllShops(0, 50);

  useEffect(() => {
    if (data) {
      if (data?.allShops === null) {
        // showToast({
        //   message: "You do not have permission to view this page.",
        //   header: "Permission Denied",
        //   type: ToastType.ERROR,
        // });
        // navigate("/login");
        // console.log("You do not have permission to view this page.");
      }
    }
  }, [data]);

  const handleManagement = (view: string) => {
    console.log("Management view changed to:", view);
    
    setView(view);
  };

  const renderView = () => {
    switch (view) {
      case "product":
        return shop === "Select Shop" ? <></> : <MngProducts shopName={shop} />;
      case "category":
        return <MngCategories />;
      case "discount":
        return <MngDiscounts />;
      case "shop":
        return <MngShops />;
      case "user":
        return <MngUsers />;
      case "order":
        return shop === "Select Shop" ? (
          <></>
        ) : (
          <MngOrders
            shops={data?.allShops?.items?.map((shop) => shop.name) ?? []}
          />
        );
      default:
        return <></>;
    }
  };

  const handleShopChange = (shopName: string) => {
    setShop(shopName);
  };

  const handleShopRefresh = () => {
    refetch();
  };

  const renderShopsDropdown = () => {
    if (data) {
      return (
        <InputGroup className="mb-3">
          <InputGroup.Text style={dropdownName}>Select shop</InputGroup.Text>
          <Dropdown>
            <Dropdown.Toggle
              variant="dark"
              id="dropdown-basic"
              style={dropdownToggle}
            >
              {shop}
            </Dropdown.Toggle>

            <Dropdown.Menu style={dropdownMenu}>
              {data?.allShops?.items.map((shop: any) => (
                <Dropdown.Item
                  key={shop.id}
                  onClick={() => handleShopChange(shop.name)}
                  style={dropdownItem}
                >
                  {shop.name}
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
            <InputGroup.Text style={dropdownName} onClick={handleShopRefresh}>
              <ArrowClockwise size={20} />
            </InputGroup.Text>
          </Dropdown>
        </InputGroup>
      );
    }
  };

  // const mainContent = () => {
  //   return (
  //     <Container>
  //       <Row>
  //         <Col md={4}>
  //           {" "}
  //           <br />
  //         </Col>
  //       </Row>
  //       <Row>
  //         <Col md={4}>
  //           <h1>Management</h1>
  //         </Col>
  //         {view !== "shop" && view !== "category" ? (
  //           <Col md={{ span: 2, offset: 6 }}>{renderShopsDropdown()}</Col>
  //         ) : (
  //           <></>
  //         )}
  //       </Row>

  //       <hr />
  //       <ButtonGroup aria-label="Basic example">
  //         <Button
  //           style={view === "shop" ? btnActive : btnInActive}
  //           onClick={() => handleManagement("shop")}
  //         >
  //           My shops
  //         </Button>
  //         <Button
  //           style={view === "category" ? btnActive : btnInActive}
  //           onClick={() => handleManagement("category")}
  //         >
  //           Categories
  //         </Button>
  //         <Button
  //           style={view === "product" ? btnActive : btnInActive}
  //           onClick={() => handleManagement("product")}
  //         >
  //           My Products
  //         </Button>
  //         <Button
  //           style={view === "discount" ? btnActive : btnInActive}
  //           onClick={() => handleManagement("discount")}
  //         >
  //           My Discount
  //         </Button>
  //       </ButtonGroup>
  //       {renderView()}
  //     </Container>
  //   );
  // };

  const hasManagerAccess = () => {
    // console.log(localStorage.getItem("roles"));
    // console.log(JSON.parse(localStorage.getItem("roles") ?? ""));

    return (
      JSON.parse(localStorage.getItem("roles") ?? "").filter(
        (role: string) => role === "Admin" || role === "Manager"
      ).length > 0
    );
  };

  const hasAdminAccess = () => {
    return (
      JSON.parse(localStorage.getItem("roles") ?? "").filter(
        (role: string) => role === "Admin"
      ).length > 0
    );
  };

  const alterContent = () => {
    return (
      <Container>
        <h1>Management</h1>
        <Row>
          {/* <Col md={{ span: 1, offset: 4 }}>
            {" "}
            <br />
          </Col> */}
          {view !== "shop" && view !== "category" && view !== "order" ? (
            <Col md={{ span: 4, offset: 9 }}>{renderShopsDropdown()}</Col>
          ) : (
            <></>
          )}
        </Row>
        <br />
        <Row>
          <Col md={2}>
            <Row>
              <Col md={4} style={emptyRow}>
                {" "}
              </Col>
            </Row>
            <Tab.Container id="left-tabs-example" defaultActiveKey="first">
              {/* <Row> */}
              {/* <Col sm={3}> */}
              <Nav variant="pills" className="flex-column">
                <Nav.Item>
                  {/* <Nav.Link eventKey="first">Tab 1</Nav.Link> */}
                  <Button
                    style={view === "shop" ? btnActive : btnInActive}
                    onClick={() => handleManagement("shop")}
                  >
                    Shops
                  </Button>
                </Nav.Item>
                <Nav.Item>
                  {/* <Nav.Link eventKey="second">Tab 2</Nav.Link> */}
                  <Button
                    style={view === "product" ? btnActive : btnInActive}
                    onClick={() => handleManagement("product")}
                  >
                    Products
                  </Button>
                </Nav.Item>
                <Nav.Item>
                  <Button
                    style={view === "order" ? btnActive : btnInActive}
                    onClick={() => handleManagement("order")}
                  >
                    Orders
                  </Button>
                </Nav.Item>
                {hasManagerAccess() ? (
                  <Nav.Item>
                    {/* <Nav.Link eventKey="second">Tab 2</Nav.Link> */}
                    <Button
                      style={view === "category" ? btnActive : btnInActive}
                      onClick={() => handleManagement("category")}
                    >
                      Categories
                    </Button>
                  </Nav.Item>
                ) : (
                  <></>
                )}
                {hasAdminAccess() ? (
                  <Nav.Item>
                    {/* <Nav.Link eventKey="second">Tab 2</Nav.Link> */}
                    <Button
                      style={view === "user" ? btnActive : btnInActive}
                      onClick={() => handleManagement("user")}
                    >
                      Users
                    </Button>
                  </Nav.Item>
                ) : (
                  <></>
                )}

                <Nav.Item>
                  {/* <Nav.Link eventKey="second">Tab 2</Nav.Link> */}
                  {/* <Button
                        style={view === "discount" ? btnActive : btnInActive}
                        onClick={() => handleManagement("discount")}
                      >
                        My Discount
                      </Button> */}
                </Nav.Item>
              </Nav>
              {/* </Col> */}
              {/* <Col sm={8}>
                  <Tab.Content>{renderView()}</Tab.Content>
                </Col> */}
              {/* </Row> */}
            </Tab.Container>
          </Col>
          <Col md={10}>{renderView()}</Col>
          {/* <Col md={4}>
            <h1>Management</h1>
          </Col> */}
          {/* <Col md={4}>
            <h1>Management</h1>
          </Col> */}
          {/* {view !== "shop" && view !== "category" ? (
            <Col md={{ span: 2, offset: 6 }}>{renderShopsDropdown()}</Col>
          ) : (
            <></>
          )} */}
        </Row>

        {/* <hr /> */}
        {/* <ButtonGroup aria-label="Basic example">
          <Button
            style={view === "shop" ? btnActive : btnInActive}
            onClick={() => handleManagement("shop")}
          >
            My shops
          </Button>
          <Button
            style={view === "category" ? btnActive : btnInActive}
            onClick={() => handleManagement("category")}
          >
            Categories
          </Button>
          <Button
            style={view === "product" ? btnActive : btnInActive}
            onClick={() => handleManagement("product")}
          >
            My Products
          </Button>
          <Button
            style={view === "discount" ? btnActive : btnInActive}
            onClick={() => handleManagement("discount")}
          >
            My Discount
          </Button>
        </ButtonGroup> */}
        {/* {renderView()} */}
      </Container>
    );
  };

  return (
    <>{alterContent()}</>
    // <>
    //   {mainContent()}
    // </>
  );

  // return (
  //   <Container>
  //     <Row>
  //       <Col md={4}>
  //         {" "}
  //         <br />
  //       </Col>
  //     </Row>
  //     <Row>
  //       <Col md={4}>
  //         <h1>Management</h1>
  //       </Col>
  //       {view !== "shop" && view !== "category" ? (
  //         <Col md={{ span: 2, offset: 6 }}>{renderShopsDropdown()}</Col>
  //       ) : (
  //         <></>
  //       )}
  //     </Row>

  //     <hr />
  //     <ButtonGroup aria-label="Basic example"  >
  //       <Button
  //         style={view === "shop" ? btnActive : btnInActive}
  //         onClick={() => handleManagement("shop")}
  //       >
  //         My shops
  //       </Button>
  //       <Button
  //         style={view === "category" ? btnActive : btnInActive}
  //         onClick={() => handleManagement("category")}
  //       >
  //         Categories
  //       </Button>
  //       <Button
  //         style={view === "product" ? btnActive : btnInActive}
  //         onClick={() => handleManagement("product")}
  //       >
  //         My Products
  //       </Button>
  //       <Button
  //         style={view === "discount" ? btnActive : btnInActive}
  //         onClick={() => handleManagement("discount")}
  //       >
  //         My Discount
  //       </Button>
  //     </ButtonGroup>
  //     {renderView()}
  //   </Container>
  // );
};

export default Management;
