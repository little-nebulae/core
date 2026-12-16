import type { ErrorObject, Options } from "serialize-error";

import { type } from "arktype";
import { serializeError } from "serialize-error";

import { JsonValueSchema } from "@/json/schemas/value";

export const ErrorObjectSchema = type.declare<ErrorObject>().type({
  "name?": "string",
  "message?": "string",
  "cause?": "unknown",
  "stack?": "string",
  "code?": "string",
  "[string]": JsonValueSchema,
});

export function serializeUnknownError(
  error: unknown,
  { maxDepth = 50, useToJSON = true }: Options = {},
) {
  const errorObject = serializeError(error, { maxDepth, useToJSON });
  return JsonValueSchema.assert(errorObject);
}
