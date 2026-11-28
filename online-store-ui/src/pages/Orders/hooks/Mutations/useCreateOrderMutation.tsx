import { gql } from "@apollo/client";

const useCreateOrderMutation = gql`
  mutation CreateOrder(
    $products: [ProductRequestInput!]!
    $customer: CustomerRequestInput!
    $paymentMethod: PaymentMethod!
    $deliveryMethod: DeliveryMethod!
    $totalPrice: Decimal!
    $comment: String
  ) {
    createOrder(
      request: {
        products: $products
        customer: $customer
        paymentMethod: $paymentMethod
        deliveryMethod: $deliveryMethod
        totalPrice: $totalPrice
        comment: $comment
      }
    ) {
      result
    }
  }
`;

export default useCreateOrderMutation;
