import type {
  JsonArray,
  JsonObject,
  JsonPrimitive,
  JsonValue,
} from "type-fest";

import { type } from "arktype";

const JsonModule = type.module({
  JsonPrimitive: "string | number | boolean | null",
  JsonObject: "Record<string, JsonValue>",
  JsonArray: "JsonValue[]",
  JsonValue: "JsonPrimitive | JsonObject | JsonArray",
});

export const JsonPrimitiveSchema = JsonModule.JsonPrimitive.as<JsonPrimitive>();

export const JsonObjectSchema = JsonModule.JsonObject.as<JsonObject>();

export const JsonArraySchema = JsonModule.JsonArray.as<JsonArray>();

export const JsonValueSchema = JsonModule.JsonValue.as<JsonValue>();
