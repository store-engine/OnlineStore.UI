import { useQuery } from "@apollo/client";
import { useShopsQuery } from "./queries/useShopsQuery";
import { GetShopsResponse } from "../../Management/MngProducts/hooks/types";

const useProducts = (skip: number, take: number) => {
  return useQuery<GetShopsResponse>(useShopsQuery, {
    variables: { skip, take },
    fetchPolicy: "no-cache",
    errorPolicy: "all",
    onError: () => {},
  });
};

export default useProducts;
