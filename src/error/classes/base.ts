import { type } from "arktype";

import { ErrorObjectSchema } from "@/error/schemas";

export abstract class BaseError<TCode extends string> extends Error {
  // oxlint-disable-next-line unicorn/custom-error-definition
  abstract override readonly name: string;
  declare readonly message: string;
  declare readonly cause?: unknown;
  declare readonly stack?: string;

  abstract readonly code: TCode;

  constructor({ message, cause }: { message: string; cause?: unknown }) {
    super(message, { cause });
  }
}
export type AnyBaseError = BaseError<string>;

export const BaseErrorObjectSchema = type("<tCode extends string>", {
  "...": ErrorObjectSchema,
  code: "tCode",
});
export const AnyBaseErrorObjectSchema =
  BaseErrorObjectSchema("string").readonly();
