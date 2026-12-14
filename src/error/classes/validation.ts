import type { ArkErrors } from "arktype";

import { BaseError } from "@/error/classes/base";

export const VALIDATION_ERROR_CODE = "VALIDATION_ERROR";

export class ValidationError extends BaseError<ArkErrors> {
  readonly name = "ValidationError";
  readonly code = VALIDATION_ERROR_CODE;

  constructor({ message, cause }: { message?: string; cause: ArkErrors }) {
    super({ message: message ?? cause.summary, cause });
  }
}
