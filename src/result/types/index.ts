import type { AnyCompactBaseError } from "@/error/classes/base";
import type { AnyFailure, AnySuccess } from "@/result/schemas";

export interface Success<TData> extends AnySuccess {
  data: TData;
}

export interface Failure<
  TError extends AnyCompactBaseError,
> extends AnyFailure {
  error: TError;
}

export type Result<TData, TError extends AnyCompactBaseError> =
  | Success<TData>
  | Failure<TError>;

export type AsyncResult<TData, TError extends AnyCompactBaseError> = Promise<
  Result<TData, TError>
>;
