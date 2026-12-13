import { type } from "arktype";

import { ErrorObjectSchema } from "@/error/schemas";

export abstract class BaseError extends Error {
  // oxlint-disable-next-line unicorn/custom-error-definition
  abstract override readonly name: string;
  abstract readonly code: string;

  declare readonly message: string;
  declare readonly cause?: unknown;
  declare readonly stack?: string;

  constructor({ message, cause }: { message: string; cause?: unknown }) {
    super(message, { cause });
  }
}

export const BaseErrorObjectSchema = type("<tCode extends string>", {
  "...": ErrorObjectSchema,
  code: "tCode",
});
export const AnyBaseErrorObjectSchema =
  BaseErrorObjectSchema("string").readonly();
