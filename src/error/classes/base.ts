import { type } from "arktype";

import { ErrorObjectSchema } from "@/error/schemas";

export abstract class BaseError<TCode extends string> extends Error {
  abstract code: TCode;

  constructor({ message, cause }: { message: string; cause?: unknown }) {
    super(message, { cause });
    this.name = "BaseError";
  }
}
export type AnyBaseError = BaseError<string>;

export const BaseErrorObjectSchema = type("<tCode extends string>", {
  "...": ErrorObjectSchema,
  code: "tCode",
});
export const AnyBaseErrorObjectSchema = BaseErrorObjectSchema("string");
