import { type } from "arktype";

export const BaseErrorMetaSchema = type("Record<string, unknown> | null");
export type BaseErrorMeta = typeof BaseErrorMetaSchema.infer;

export const BaseErrorCoreSchema = type.generic(
  ["tCode", "string"],
  ["tMeta", BaseErrorMetaSchema],
)({
  code: "tCode",
  message: "string",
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
