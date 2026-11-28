import { useQuery } from "@apollo/client";
import { GetFullProductResponse } from "./types";
import { useFullProductQuery } from "./queries/useFullProductQuery";

const useFullProduct = (id: string) => {
  return useQuery<GetFullProductResponse>(useFullProductQuery, {
    variables: { id },
    fetchPolicy: "no-cache",
    errorPolicy: "all",
    onError: () => {},
  });
};

export default useFullProduct;

