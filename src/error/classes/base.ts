export abstract class BaseError<TCode extends string> extends Error {
  abstract code: TCode;

  constructor({ message, cause }: { message: string; cause?: unknown }) {
    super(message, { cause });
    this.name = "BaseError";
  }
}

export type AnyBaseError = BaseError<string>;
