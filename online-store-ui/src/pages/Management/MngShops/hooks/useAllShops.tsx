import { useQuery } from "@apollo/client";
import { useShopsQuery } from "./queries/useShopsQuery";
import { GetAllShopsResponse } from "../types";

const useAllShops = (skip: number, take: number) => {
  return useQuery<GetAllShopsResponse>(useShopsQuery, {
    variables: { skip, take },
    fetchPolicy: "no-cache",
    errorPolicy: "all",
    onError: () => {
      // console.log(error);
    },
  });
};

export default useAllShops;