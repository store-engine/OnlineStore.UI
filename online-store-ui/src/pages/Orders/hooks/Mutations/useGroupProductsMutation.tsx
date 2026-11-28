import { gql } from "@apollo/client";

const useGroupProductsMutation = gql`
  mutation GroupProducts(
    $products: [ProductRequestInput!]!
    $totalPrice: Decimal!
  ) {
    groupProducts(request: { products: $products, totalPrice: $totalPrice }) {
      shops {
        id
        name
        totalPrice
        products {
          id
          price
          count
          name
        }
      }
      totalPrice
    }
  }
`;

export default useGroupProductsMutation;
