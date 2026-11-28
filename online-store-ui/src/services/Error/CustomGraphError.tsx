import { CustomError } from "./CustomError";

export type CustomGraphError = {
    graphQLErrors: CustomError[];
    // extensions: { code: string; schemaName: string };
  };