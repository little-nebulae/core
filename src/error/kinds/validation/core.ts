import { FlatArkErrorMessagesByPathSchema } from "@/arktype/schemas";
import { BaseErrorCoreSchema } from "@/error/kinds/base/core";
import { ValidationErrorCodeSchema } from "@/error/kinds/validation/code";

export const ValidationErrorCoreSchema = BaseErrorCoreSchema(
  ValidationErrorCodeSchema,
  FlatArkErrorMessagesByPathSchema,
);
export type ValidationErrorCore = typeof ValidationErrorCoreSchema.infer;
