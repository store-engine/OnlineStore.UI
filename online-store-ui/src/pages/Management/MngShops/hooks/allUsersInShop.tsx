import { useQuery } from "@apollo/client";
import { GetAllUsersInShopResponse } from "../types";
import { allUsersInShopQuery } from "./queries/allUsersInShopQuery";

export function useAllUsersInShop(shopName: string) {
  return useQuery<GetAllUsersInShopResponse>(allUsersInShopQuery, {
    variables: { shopName },
    fetchPolicy: "no-cache",
    errorPolicy: "all",
    onError: () => {},
  });
}

export default useAllUsersInShop;