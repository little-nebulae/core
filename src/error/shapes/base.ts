import { type } from "arktype";

import { UnknownRecordSchema } from "@/arktype/schemas";
import { NonBlankStringSchema } from "@/string/schemas";

export const BaseErrorMetaSchema = type.or(UnknownRecordSchema, "null");
export type BaseErrorMeta = typeof BaseErrorMetaSchema.infer;

export const BaseErrorCoreSchema = type.generic(
  ["tCode", "string"],
  ["tMeta", BaseErrorMetaSchema],
)({
  code: "tCode",
  message: NonBlankStringSchema,
  meta: "tMeta",
});
