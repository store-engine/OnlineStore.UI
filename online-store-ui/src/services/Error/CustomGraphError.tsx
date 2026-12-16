import { CustomError } from "./CustomError";

export type CustomGraphError = {
    graphQLErrors: CustomError[];
  };