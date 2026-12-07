import type { ArkErrors } from "arktype";

import { BaseError } from "@/error/classes/base";

export const VALIDATION_ERROR_CODE = "VALIDATION_ERROR";
export type ValidationErrorCode = typeof VALIDATION_ERROR_CODE;

export class ValidationError extends BaseError<ValidationErrorCode, ArkErrors> {
  readonly code = VALIDATION_ERROR_CODE;

  constructor({ message, cause }: { message?: string; cause: ArkErrors }) {
    super(message ?? cause.summary, cause);
    this.name = "ValidationError";
  }
}
