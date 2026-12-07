export abstract class BaseError<
  TCode extends string,
  TCause = undefined,
> extends Error {
  abstract readonly code: TCode;
  declare readonly cause: TCause;

  constructor(
    message: string,
    ...[cause]: TCause extends undefined ? [] : [TCause]
  ) {
    super(message, { cause });
    this.name = "BaseError";
  }
}

export type AnyBaseError = BaseError<string, unknown>;
