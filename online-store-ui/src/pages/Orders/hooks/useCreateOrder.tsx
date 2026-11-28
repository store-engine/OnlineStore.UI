import { useMutation } from "@apollo/client";
import useCreateOrderMutation from "./Mutations/useCreateOrderMutation";
import { OrderRequest } from "../types";

const useCreateOrder = (order: OrderRequest) => {
  return useMutation(useCreateOrderMutation, {
    variables: {
      products: order.products,
      totalPrice: order.totalPrice,
      customer: order.customer,
      paymentMethod: order.paymentMethod,
      deliveryMethod: order.deliveryMethod,
      comment: order.comment,
    },

    onError: () => {
      // console.log(error); // the error if that is the case
    },
  });
};

export default useCreateOrder;
