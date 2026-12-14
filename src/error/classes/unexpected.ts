import { type } from "arktype";

import { BaseError, CompactBaseErrorSchema } from "@/error/classes/base";

export const UNEXPECTED_ERROR_CODE = "UNEXPECTED_ERROR";

export class UnexpectedError extends BaseError<unknown> {
  readonly name = "UnexpectedError";
  readonly code = UNEXPECTED_ERROR_CODE;

  constructor({ message, cause }: { message: string; cause: unknown }) {
    super({ message, cause });
  }
}

export const CompactUnexpectedErrorSchema = CompactBaseErrorSchema(
  type.unit(UNEXPECTED_ERROR_CODE),
);
