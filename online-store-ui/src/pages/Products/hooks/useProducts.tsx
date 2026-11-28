import { useQuery } from "@apollo/client";
import { useProductsQuery } from "./queries/useProductsQuery";
import { GetProductsResponse } from "../../Management/MngProducts/hooks/types";

const useProducts = (skip: number, take: number, order: object, where: object) => {
  return useQuery<GetProductsResponse>(useProductsQuery, {
    variables: { skip, take, order, where},
    fetchPolicy: "no-cache",
    errorPolicy: "all",
    onError: () => {},
  });
};

export default useProducts;
