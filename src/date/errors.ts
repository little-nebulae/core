import { BaseError } from "@/error/classes/base";

export const INVALID_DATE_ERROR_CODE = "INVALID_DATE_ERROR";
export type InvalidDateErrorCode = typeof INVALID_DATE_ERROR_CODE;

export class InvalidDateError extends BaseError<
  InvalidDateErrorCode,
  RangeError | "Invalid Date"
> {
  readonly code = INVALID_DATE_ERROR_CODE;

  constructor({
    message,
    cause,
  }: {
    message?: string;
    cause: RangeError | "Invalid Date";
  }) {
    super(
      message ?? (cause instanceof RangeError ? cause.message : cause),
      cause,
    );
    this.name = "InvalidDateError";
  }
}
