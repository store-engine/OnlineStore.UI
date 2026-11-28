export type LoginResponse = {
  tokenId: string;
  expiration: string;
  user: {
    id: string;
    username: string;
    email: string;
  };
  roles: string[];
};

export type ConfirmEmailResponse = {
  confirmEmail: {
    __typename?: "ConfirmEmailResponse";
    isConfirmed: boolean;
  };
};
