import { useQuery } from "@apollo/client";
import { OrderDetailsResponse } from "../types";
import { useOrderQuery } from "./queries/useOrderQuery";

const useOrder = (id: string, shopName: string) => {
  return useQuery<OrderDetailsResponse>(useOrderQuery, {
    variables: { orderId: id, shopName },
    fetchPolicy: "no-cache",
    errorPolicy: "all",
    onError: () => {},
  });
};

export default useOrder;
