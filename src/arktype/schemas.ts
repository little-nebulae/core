import { type } from "arktype";

export const FlatArkErrorMessagesByPathSchema = type(
  "<tPath extends string>",
  "Record<tPath, string[]>",
);
