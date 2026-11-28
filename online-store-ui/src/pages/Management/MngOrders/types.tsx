import { Scalars } from "../../../services/types";

export type GetOrdersResponse = {
  orders: {
    __typename?: "OrdersCollectionSegment";
    totalCount: Scalars["Int"];
    items: Array<OrderResponse>;
  };
};

export type OrderResponse = {
  __typename?: "OrderResponse";
  id: Scalars["Guid"];
  shopId: Scalars["Guid"];
  shopName: Scalars["String"];
  state: Scalars["String"];
  createdAt: Scalars["String"];
  productCount: Scalars["Int"];
};

export type OrderDetailsResponse = {
  order: {
    __typename?: "OrderDetailsResponse";
    id: Scalars["Guid"];
    shopId: Scalars["Guid"];
    shopName: Scalars["String"];
    state: Scalars["String"];
    createdAt: Scalars["String"];
    totalPrice: Scalars["Float"];
    products: Array<ProductCartResponse>;
    customer: CustomerResponse;
    paymentMethod: Scalars["String"];
    deliveryMethod: Scalars["String"];
  };
};

export type ProductCartResponse = {
  __typename?: "ProductCartResponse";
  id: Scalars["Guid"];
  price: Scalars["Float"];
  count: Scalars["Int"];
  name: Scalars["String"];
};

export type CustomerResponse = {
  __typename?: "CustomerResponse";
  firstName: Scalars["String"];
  lastName: Scalars["String"];
  email: Scalars["String"];
  phone: Scalars["String"];
  address: Scalars["String"];
};
