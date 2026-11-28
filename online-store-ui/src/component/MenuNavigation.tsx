import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
// import NavDropdown from "react-bootstrap/NavDropdown";
import { useAuth } from "../services/AuthContext";
import { isTokenExpired } from "../services/authService";
import { Cart3 } from "react-bootstrap-icons";
import { useState } from "react";
import CartModal from "../pages/Cart/CartModal";

const MenuNavigation = () => {
  const auth = useAuth();
  const isAuthenticated = auth?.isAuthenticated;
  const logout = auth?.logout;
  const user = localStorage.getItem("email");
  const [showCart, setShowCart] = useState(false);

  return (
    <>
      <Navbar
        sticky="top"
        expand="lg"
        // className="bg-body-tertiary "
        className="navbar-background"
        // bg="dark"
        // data-bs-theme="dark"
      >
        <Container>
          <Navbar.Brand href="/">Demo Store</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="/">Home</Nav.Link>
              <Nav.Link href="/products">Products</Nav.Link>
              <Nav.Link href="/orders">Orders</Nav.Link>
              {isAuthenticated && !isTokenExpired() ? (
                <Nav.Link href="/mng">Management</Nav.Link>
              ) : (
                <></>
              )}
              {/* <Nav.Link href="/mng">Management</Nav.Link> */}
              {/* <NavDropdown title="Management" id="basic-nav-dropdown">
              <NavDropdown.Item href="/mng/products">Products</NavDropdown.Item>
              <NavDropdown.Item href="/mng/categories">
                Categories
              </NavDropdown.Item>
              <NavDropdown.Item href="/mng/discounts">
                Discount
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="/mng/users">Users</NavDropdown.Item>
            </NavDropdown> */}
            </Nav>
          </Navbar.Collapse>
          <Nav>
            <>
              <Cart3 size={24} onClick={() => setShowCart(!showCart)} />
              {/* <Badge bg="secondary" text="light">
                  2
                </Badge> */}
            </>
          </Nav>
          {isAuthenticated && !isTokenExpired() ? (
            <>
              <Navbar.Collapse className="justify-content-end">
                <Navbar.Text>
                  Signed in as: <a href="/account">{user}</a>
                </Navbar.Text>
              </Navbar.Collapse>
              <Nav>
                <Nav.Link href="/" onClick={logout}>
                  Sign out
                </Nav.Link>
              </Nav>
            </>
          ) : (
            <Nav>
              <Nav.Link href="/register-user">Registration</Nav.Link>
              <Nav.Link href="/login">Sign in</Nav.Link>
            </Nav>
          )}
        </Container>
      </Navbar>
      <CartModal
        show={showCart}
        setShow={setShowCart}
        // cartItems={cartItems}
        onClose={() => setShowCart(false)}
      />
    </>
  );
};

export default MenuNavigation;
