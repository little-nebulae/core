import type {
  JsonArray,
  JsonObject,
  JsonPrimitive,
  JsonValue,
} from "type-fest";

import { type } from "arktype";

export const JsonPrimitiveSchema = type(
  "string | number | boolean | null",
).as<JsonPrimitive>();

export const JsonValueSchema = type
  .or(JsonPrimitiveSchema, "object.json")
  .as<JsonValue>();

export const JsonObjectSchema = type
  .Record("string", JsonValueSchema)
  .as<JsonObject>();

export const JsonArraySchema = JsonValueSchema.array().as<JsonArray>();
