export type CustomError = {
    message: string;
    locations: { line: number; column: number }[];
    path: string[];
    extensions: { code: string; schemaName: string };
  };