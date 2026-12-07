import { type } from "arktype";

const JSONModule = type.module({
  JSONPrimitive: "string | number | boolean | null",
  JSONObject: "Record<string, JSONValue>",
  JSONArray: "JSONValue[]",
  JSONValue: "JSONPrimitive | JSONObject | JSONArray",
});

export const JSONPrimitiveSchema = JSONModule.JSONPrimitive;
export type JSONPrimitive = typeof JSONPrimitiveSchema.infer;

export const JSONObjectSchema = JSONModule.JSONObject;
export type JSONObject = typeof JSONObjectSchema.infer;

export const JSONArraySchema = JSONModule.JSONArray;
export type JSONArray = typeof JSONArraySchema.infer;

export const JSONValueSchema = JSONModule.JSONValue;
export type JSONValue = typeof JSONValueSchema.infer;
