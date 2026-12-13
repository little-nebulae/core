import { type } from "arktype";

export const ErrorObjectSchema = type({
  name: "string",
  message: "string",
  "cause?": "unknown",
  "stack?": "string",
});

export const FlatErrorSchema = type("<tCode extends string>", {
  code: "tCode",
  message: "string.nonblank",
});

export const AnyFlatErrorSchema = FlatErrorSchema("string");
