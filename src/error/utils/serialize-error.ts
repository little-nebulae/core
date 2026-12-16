import type { ErrorObject } from "serialize-error";

import { type } from "arktype";

import { JsonValueSchema } from "@/json/schemas/value";

export const ErrorObjectSchema = type.declare<ErrorObject>().type({
  "name?": "string",
  "message?": "string",
  "cause?": "unknown",
  "stack?": "string",
  "code?": "string",
  "[string]": JsonValueSchema,
});
