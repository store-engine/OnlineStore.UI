import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import ErrorPage from "./pages/ErrorPage";
import LoginPage from "./pages/Account/LoginPage";
// import MngCategories from "./pages/Management/MngCategories/MngCategories";
import MngDiscounts from "./pages/Management/MngDiscounts";
// import MngProducts from "./pages/Management/MngProducts/MngProducts";
import MngUsers from "./pages/Management/MngUsers/MngUsers";
import Orders from "./pages/Orders/Orders";
import Products from "./pages/Products/Products";
// import CreateProduct from "./pages/Management/MngProducts/CreateProduct";
// import CreateCategory from "./pages/Management/MngCategories/CreateCategory";
import RegisterUser from "./pages/Management/MngUsers/RegisterUser";
import ActivationUser from "./pages/Account/ActivationUser";
import RegisterAdmin from "./pages/Management/MngUsers/RegisterAdmin";
import Management from "./pages/Management/Management";
import EditProduct from "./pages/Management/MngProducts/Product/EditProduct";
import MngOrder from "./pages/Management/MngOrders/MngOrder";

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/*" element={<ErrorPage />} />
      <Route path="/mng" element={<Management />}>
        {/* <Route path="/mng/products" element={<MngProducts />} /> */}
        {/* <Route
          path="/mng/products/create-product"
          element={<CreateProduct />}
        />
        <Route path="/mng/categories" element={<MngCategories />} />
        <Route path="/mng/categories/create-category" element={<CreateCategory />} />
        <Route path="/mng/discounts" element={<MngDiscounts />} />
        <Route path="/mng/users" element={<MngUsers />} /> */}
        {/* <Route path="/mng/users/register-user" element={<RegisterUser />} /> */}
      </Route>
      {/* <Route path="/mng/products" element={<MngProducts />} />
      <Route path="/mng/products/create-product" element={<CreateProduct />} />
      <Route path="/mng/categories" element={<MngCategories />} /> */}
      <Route path="/mng/discounts" element={<MngDiscounts />} />
      <Route path="/mng/users" element={<MngUsers />} />
      <Route path="/products" element={<Products />} />
      {/* <Route
          path="/mng/products/create-product"
          element={<CreateProduct />}
        /> */}
      <Route path="/orders" element={<Orders />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register-user" element={<RegisterUser />} />
      <Route path="/register-admin" element={<RegisterAdmin />} />
      <Route
        path="/account/activation/:email/:activcode"
        element={<ActivationUser />}
      />
      <Route
        path="/mng/product/:id"
        element={<EditProduct />}
      />
      <Route
        path="/mng/order/:shopName/:id"
        element={<MngOrder />}
      />
    </Routes>
  );
};

export default AppRoutes;
