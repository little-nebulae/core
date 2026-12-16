import { FlatArkErrorMessagesByPathSchema } from "@/arktype/schemas";
import { SerializedBaseErrorSchema } from "@/error/kinds/base/serialized";
import { ValidationErrorCodeSchema } from "@/error/kinds/validation/code";
import { JsonValueSchema } from "@/json/schemas/value";

export const SerializedValidationErrorSchema = SerializedBaseErrorSchema(
  ValidationErrorCodeSchema,
  JsonValueSchema,
  FlatArkErrorMessagesByPathSchema,
);
export type SerializedValidationError =
  typeof SerializedValidationErrorSchema.infer;
