import type { JsonValue } from "type-fest";

import { type } from "arktype";

import type { NonBlankString } from "@/string/schemas";

import { NarrowErrorSchema } from "@/error/shapes/error";
import { JsonObjectSchema, JsonValueSchema } from "@/json/schemas/value";
import { NonBlankStringSchema } from "@/string/schemas";

export const BaseErrorMetaSchema = type.or("Record<string, unknown>", "null");
export type BaseErrorMeta = typeof BaseErrorMetaSchema.infer;

export const BaseErrorCoreSchema = type.generic(
  ["tCode", "string"],
  ["tMeta", BaseErrorMetaSchema],
)({
  code: "tCode",
  message: NonBlankStringSchema,
  meta: "tMeta",
});

export const AnyBaseErrorCoreSchema = BaseErrorCoreSchema(
  "string",
  BaseErrorMetaSchema,
);
export type AnyBaseErrorCore = typeof AnyBaseErrorCoreSchema.infer;

export interface BaseErrorCore<
  TCode extends string,
  TMeta extends BaseErrorMeta,
> extends AnyBaseErrorCore {
  code: TCode;
  meta: TMeta;
}

export const SerializedBaseErrorMetaSchema = type.or(JsonObjectSchema, "null");
export type SerializedBaseErrorMeta =
  typeof SerializedBaseErrorMetaSchema.infer;

export const SerializedBaseErrorSchema = type.generic(
  ["tCode", "string"],
  ["tCause", JsonValueSchema],
  ["tMeta", SerializedBaseErrorMetaSchema],
)({
  "...": NarrowErrorSchema,
  cause: "tCause",
  code: "tCode",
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
  cause: TCause;
  code: TCode;
  meta: TMeta;
}

export abstract class BaseError<
  TCode extends string,
  TCause,
  TMeta extends BaseErrorMeta,
>
  extends Error
  implements BaseErrorCore<TCode, TMeta>
{
  declare message: NonBlankString;
  declare cause: TCause;

  abstract readonly code: TCode;
  readonly meta: TMeta;

  constructor({
    message,
    cause,
    meta,
  }: {
    message: string;
    cause: TCause;
    meta: TMeta;
  }) {
    super(message, { cause });
    this.name = "BaseError";
    this.meta = meta;
  }

  getCore(): BaseErrorCore<TCode, TMeta> {
    return { code: this.code, message: this.message, meta: this.meta };
  }

  abstract serialize(): SerializedBaseError<
    TCode,
    JsonValue,
    SerializedBaseErrorMeta
  >;
}
