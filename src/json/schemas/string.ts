import type { Tagged } from "type-fest";

import { type } from "arktype";

import type { JSONValue } from "@/json/schemas/value";

export type JSONStringTagName = "JSONString";

export type JSONString<TOf extends JSONValue = JSONValue> = Tagged<
  string,
  JSONStringTagName,
  TOf
>;

export const JSONStringSchema = type("string.json").as<JSONString>();
