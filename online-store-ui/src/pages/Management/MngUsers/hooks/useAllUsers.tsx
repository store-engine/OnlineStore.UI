import { useQuery } from "@apollo/client";
import { GetAllUsersResponse } from "./types";
import { useAllUsersQuery } from "./queries/useAllUsersQuery";

const useAllUsers = (skip: number, take: number) => {
  return useQuery<GetAllUsersResponse>(useAllUsersQuery, {
    variables: { skip, take },
    fetchPolicy: "no-cache",
    errorPolicy: "all",
    onError: () => {},
  });
};

export default useAllUsers;