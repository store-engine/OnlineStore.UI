import { BrowserRouter } from "react-router-dom";
import MenuNavigation from "./component/MenuNavigation";
import { Container } from "react-bootstrap";
import { ApolloProvider } from "@apollo/client";
import client from "./client";
import "./App.css";
import { ToastProvider } from "./component/Notification/ToastProvider";
import { AuthProvider } from "./services/AuthProvider";
import AppRoutes from "./AppRoutes";
import Footer from "./component/Footer/Footer";

function App() {
  return (
    <AuthProvider>
      <ApolloProvider client={client}>
        <BrowserRouter>
          <MenuNavigation />
          <ToastProvider>
            {/* <Container className="vh-100 vw-100 px-0"> */}
            <Container>
              <AppRoutes />
              {/* <div className="fixed-bottom">  
            <Navbar color="dark">
                <Container>
                    <NavbarBrand>Footer</NavbarBrand>
                </Container>
            </Navbar>
        </div> */}
            </Container>
          </ToastProvider>
          <Footer />
        </BrowserRouter>
      </ApolloProvider>
    </AuthProvider>
  );
}

export default App;
