import type { Options } from "serialize-error";

import { serializeError } from "serialize-error";

import { JsonValueSchema } from "@/json/schemas/value";

export function serializeUnknownError(
  error: unknown,
  { maxDepth = 50, useToJSON = true }: Options = {},
) {
  const errorObject = serializeError(error, { maxDepth, useToJSON });
  return JsonValueSchema.assert(errorObject);
}
