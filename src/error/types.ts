export interface FlatError<TCode extends string> {
  code: TCode;
  message: string;
}
export type AnyFlatError = FlatError<string>;
