import type { JsonValue, Tagged } from "type-fest";

import { type } from "arktype";

export type JsonStringTagName = "JsonString";

export type JsonString<TOf extends JsonValue = JsonValue> = Tagged<
  string,
  JsonStringTagName,
  TOf
>;

export const JsonStringSchema = type("string.json").as<JsonString>();
