import type { ArkErrors } from "arktype";

import { type } from "arktype";

import { FlatArkErrorMessagesByPathSchema } from "@/arktype/schemas";
import { BaseError, CompactBaseErrorSchema } from "@/error/classes/base";

export const VALIDATION_ERROR_CODE = "VALIDATION_ERROR";

export class ValidationError extends BaseError<ArkErrors> {
  readonly name = "ValidationError";
  readonly code = VALIDATION_ERROR_CODE;

  constructor({ message, cause }: { message?: string; cause: ArkErrors }) {
    super({ message: message ?? cause.summary, cause });
  }
}

export const CompactValidationErrorSchema = type({
  "...": CompactBaseErrorSchema(type.unit(VALIDATION_ERROR_CODE)),
  issues: FlatArkErrorMessagesByPathSchema,
});
