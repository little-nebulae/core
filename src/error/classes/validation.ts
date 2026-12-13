import type { ArkErrors } from "arktype";

import { BaseError } from "@/error/classes/base";

export const VALIDATION_ERROR_ENUM = {
  NAME: "ValidationError",
  CODE: "VALIDATION_ERROR",
} as const;

export class ValidationError extends BaseError {
  readonly name = VALIDATION_ERROR_ENUM.NAME;
  readonly code = VALIDATION_ERROR_ENUM.CODE;

  constructor({ message, cause }: { message?: string; cause: ArkErrors }) {
    super({ message: message ?? cause.summary, cause });
  }
}
