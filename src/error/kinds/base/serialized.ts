import type { JsonValue } from "type-fest";

import { type } from "arktype";

import { JsonObjectSchema, JsonValueSchema } from "@/json/schemas/value";

export const SerializedBaseErrorMetaSchema = type.or(JsonObjectSchema, "null");
export type SerializedBaseErrorMeta =
  typeof SerializedBaseErrorMetaSchema.infer;

export const SerializedBaseErrorSchema = type.generic(
  ["tCode", "string"],
  ["tCause", JsonValueSchema],
  ["tMeta", SerializedBaseErrorMetaSchema],
)({
  "...": type.instanceOf(Error),
  code: "tCode",
  cause: "tCause",
  meta: "tMeta",
});

export const AnySerializedBaseErrorSchema = SerializedBaseErrorSchema(
  "string",
  JsonValueSchema,
  SerializedBaseErrorMetaSchema,
);
export type AnySerializedBaseError = typeof AnySerializedBaseErrorSchema.infer;

export interface SerializedBaseError<
  TCode extends string,
  TCause extends JsonValue,
  TMeta extends SerializedBaseErrorMeta,
> extends AnySerializedBaseError {
  code: TCode;
  cause: TCause;
  meta: TMeta;
}
