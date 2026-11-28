import { useQuery } from "@apollo/client";
import { GetOrdersResponse } from "../types";
import { useOrdersQuery } from "./queries/useOrdersQuery";

const useOrders = (skip: number, take: number, shops: string[]) => {
  return useQuery<GetOrdersResponse>(useOrdersQuery, {
    variables: { skip, take, shops },
    fetchPolicy: "no-cache",
    errorPolicy: "all",
    onError: () => {},
  });
};

export default useOrders;