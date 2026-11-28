import { useQuery } from "@apollo/client";
import { useAllProductsQuery } from "./queries/useAllProductsQuery";
import { GetAllProductsResponse } from "./types";

const useAllProducts = (skip: number, take: number, shopName: string, order: object) => {
  return useQuery<GetAllProductsResponse>(useAllProductsQuery, {
    variables: { skip, take, shopName, order },
    fetchPolicy: "no-cache",
    errorPolicy: "all",
    onError: () => {},
  });
};

export default useAllProducts;

