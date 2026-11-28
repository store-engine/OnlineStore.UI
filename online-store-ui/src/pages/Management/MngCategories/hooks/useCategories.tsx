import { useQuery } from "@apollo/client";
// import { useAllCategoriesQuery } from "./queries/useAllCategoriesQuery";
import { GetCategoriesResponse } from "./types";
import { useCategoriesQuery } from "./queries/useCategoriesQuery";

const useCategories = (skip: number, take: number) => {
  return useQuery<GetCategoriesResponse>(
    useCategoriesQuery,
    {
      variables: { skip, take },
      fetchPolicy: "no-cache",
      errorPolicy: "all",
      onError: () => {},
    }
  );

  // return { data, loading, error, refetch };
};

export default useCategories;
