import { type } from "arktype";

import { UnknownRecordSchema } from "@/arktype/schemas";

export const BaseErrorMetaSchema = type.or(UnknownRecordSchema, "null");
export type BaseErrorMeta = typeof BaseErrorMetaSchema.infer;

export const BaseErrorCoreSchema = type.generic(
  ["tCode", "string"],
  ["tMeta", BaseErrorMetaSchema],
)({
  code: "tCode",
  message: "string.nonblank",
  meta: "tMeta",
});
