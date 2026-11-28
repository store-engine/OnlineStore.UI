import { useQuery } from "@apollo/client";
import { useAllCategoriesQuery } from "./queries/useAllCategoriesQuery";
import { GetAllCategoriesResponse } from "./types";

const useAllCategories = (skip: number, take: number) => {
  return useQuery<GetAllCategoriesResponse>(
    useAllCategoriesQuery,
    {
      variables: { skip, take },
      fetchPolicy: "no-cache",
      errorPolicy: "all",
      onError: () => {},
    }
  );

  // return { data, loading, error, refetch };
};

export default useAllCategories;
