import { type } from "arktype";

import { BaseError, BaseErrorObjectSchema } from "@/error/classes/base";

export const UNEXPECTED_ERROR_CODE = "UNEXPECTED_ERROR";
export type UnexpectedErrorCode = typeof UNEXPECTED_ERROR_CODE;

export class UnexpectedError extends BaseError<UnexpectedErrorCode> {
  readonly name = "UnexpectedError";
  readonly code = UNEXPECTED_ERROR_CODE;

  constructor({
    message,
    cause,
  }: Readonly<{ message: string; cause: unknown }>) {
    super({ message, cause });
  }
}

export const UnexpectedErrorObjectSchema = BaseErrorObjectSchema(
  type.unit(UNEXPECTED_ERROR_CODE),
).readonly();
