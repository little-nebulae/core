import type { flatMessagesByPath } from "arktype";

import { type } from "arktype";

export const PropertyKeySchema = type
  .declare<PropertyKey>()
  .type("string | number | symbol");

export const FlatArkErrorMessagesByPathSchema = type
  .declare<ReturnType<typeof flatMessagesByPath>>()
  .type("Record<string, string[]>");

export const JsonPrimitiveSchema = type("string | number | boolean | null");

export const JsonValueSchema = type.or(JsonPrimitiveSchema, "object.json");
