import { type } from "arktype";

import { BaseError, BaseErrorObjectSchema } from "@/error/classes/base";

export const UNEXPECTED_ERROR_ENUM = {
  NAME: "UnexpectedError",
  CODE: "UNEXPECTED_ERROR",
} as const;
export type UnexpectedErrorCode = (typeof UNEXPECTED_ERROR_ENUM)["CODE"];

export class UnexpectedError extends BaseError {
  readonly name = UNEXPECTED_ERROR_ENUM.NAME;
  readonly code = UNEXPECTED_ERROR_ENUM.CODE;

  constructor({ message, cause }: { message: string; cause: unknown }) {
    super({ message, cause });
  }
}

export const UnexpectedErrorObjectSchema = BaseErrorObjectSchema(
  type.unit(UNEXPECTED_ERROR_ENUM.NAME),
  type.unit(UNEXPECTED_ERROR_ENUM.CODE),
).readonly();
