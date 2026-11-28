import { Scalars } from "../../../../services/types";

export type GetAllUsersResponse = {
  users: {
    __typename?: "UsersCollectionSegment";
    totalCount: Scalars["Int"];
    items: Array<MngUser>;
  };
};

export type MngUser = {
  __typename?: "GetUserResponse";
  id: Scalars["String"];
  userName: Scalars["String"];
  role: Scalars["String"];
  email: Scalars["String"];
  emailConfirmed: Scalars["Bool"];
};
