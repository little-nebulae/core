import { type } from "arktype";

export const FlatErrorSchema = type("<tCode extends string>", {
  code: "tCode",
  message: "string.nonblank",
});

export const AnyFlatErrorSchema = FlatErrorSchema("string");
