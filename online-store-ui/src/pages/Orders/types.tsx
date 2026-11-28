// type ProductRequest = {
//     id: number;
//     // name: string;
//     // price: number;
//     quantity: number;
// };

import { Scalars } from "../../services/types";

export type ProductRequest = {
  id: Scalars["Guid"];
  quantity: Scalars["Int"];
};

export type OrderRequest = {
  products: Array<ProductRequest>;
  customer: Customer;
  paymentMethod: Scalars["String"];
  deliveryMethod: Scalars["String"];
  totalPrice: Scalars["Float"];
  comment?: Scalars["String"];
};

export type Customer = {
  firstName: Scalars["String"];
  lastName: Scalars["String"];
  phone: Scalars["String"];
  address: Scalars["String"];
  email: Scalars["String"];
};

export enum PaymentMethod {
  CASH = "CASH",
  CARD = "CARD",
}

export enum DeliveryMethod {
  DELIVERY = "DELIVERY",
  TAKEAWAY = "TAKEAWAY",
}

export type GroupProductsResponse = {
  groupProducts: {
    __typename?: "GroupProductsResponse";
    shops: Array<ShopResponse>;
    totalPrice: Scalars["Float"];
  };
};

export type ShopResponse = {
  __typename?: "orderservice_ShopResponse";
  id: Scalars["Guid"];
  name: Scalars["String"];
  totalPrice: Scalars["Float"];
  products: Array<ProductCartResponse>;
};

export type ProductCartResponse = {
  __typename?: "ProductCartResponse";
  id: Scalars["Guid"];
  price: Scalars["Float"];
  count: Scalars["Int"];
  name: Scalars["String"];
};
