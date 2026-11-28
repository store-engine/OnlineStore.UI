import { useMutation } from "@apollo/client";
import { GroupProductsResponse, OrderRequest } from "../types";
import useGroupProductsMutation from "./Mutations/useGroupProductsMutation";

const useGroupProducts = (order: OrderRequest) => {
  return useMutation<GroupProductsResponse>(useGroupProductsMutation, {
    variables: {
      products: order.products,
      totalPrice: order.totalPrice,
    },

    onError: () => {
      // console.log(error); // the error if that is the case
    },
  });
};

export default useGroupProducts;
