import { type } from "arktype";

import { ErrorObjectSchema } from "@/error/schemas";

export abstract class BaseError<TCause = unknown> extends Error {
  // oxlint-disable-next-line unicorn/custom-error-definition
  abstract override readonly name: string;
  abstract readonly code: string;

  declare cause: TCause;

  constructor({ message, cause }: { message: string; cause: TCause }) {
    super(message, { cause });
  }
}

export const BaseErrorObjectSchema = type(
  "<tName extends string, tCode extends string>",
  {
    "...": ErrorObjectSchema,
    name: "tName",
    code: "tCode",
  },
);

export const AnyBaseErrorObjectSchema = BaseErrorObjectSchema(
  "string",
  "string",
).readonly();
