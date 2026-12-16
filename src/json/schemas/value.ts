import { type } from "arktype";

export const JsonPrimitiveSchema = type("string | number | boolean | null");

export const JsonValueSchema = type.or(JsonPrimitiveSchema, "object.json");

export const JsonObjectSchema = type.Record("string", JsonValueSchema);

export const JsonArraySchema = JsonValueSchema.array();
