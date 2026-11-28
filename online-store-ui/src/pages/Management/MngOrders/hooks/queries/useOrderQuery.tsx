import { gql } from "@apollo/client";

export const useOrderQuery = gql`
  query Order($orderId: UUID!, $shopName: String!) {
    order( request: { orderId: $orderId, shopName: $shopName }) {
      id
        shopId
        shopName
        state
        createdAt
        totalPrice
        products {
            id
            price
            count
            name
        }
        customer {
            firstName
            lastName
            email
            phone
            address
        }
        paymentMethod
        deliveryMethod
    }
  }
`;
