import { type } from "arktype";

export abstract class BaseError<TCause> extends Error {
  // oxlint-disable-next-line unicorn/custom-error-definition
  abstract override readonly name: string;
  abstract readonly code: string;

  declare cause: TCause;

  constructor({ message, cause }: { message: string; cause: TCause }) {
    super(message, { cause });
  }
}
export type AnyBaseError = BaseError<unknown>;

export const CompactBaseErrorSchema = type("<tCode extends string>", {
  code: "tCode",
  message: "string.nonblank",
});

export const AnyCompactBaseErrorSchema = CompactBaseErrorSchema("string");
export type AnyCompactBaseError = typeof AnyCompactBaseErrorSchema.infer;
