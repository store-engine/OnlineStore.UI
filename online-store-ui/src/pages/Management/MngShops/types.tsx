import { Scalars } from "../../../services/types";

export type GetAllShopsResponse = {
  allShops: {
    __typename?: "AllShopsCollectionSegment";
    totalCount: Scalars["Int"];
    items: Array<AllShop>;
  };
};

export type AllShop = {
  __typename?: "GetAllShopsResponse";
  id: Scalars["String"];
  name: Scalars["String"];
  description: Scalars["String"];
  ownerEmail: Scalars["String"];
  isOwner: Scalars["Bool"];
  isPublic: Scalars["Bool"];
  isDeleted: Scalars["Bool"];
};

export type GetAllUsersInShopResponse = {
  allUsersInShop: [
    { 
      __typename?: "GetAllUsersInShopResponse"; 
      email: Scalars["String"] 
    }
  ];
};
