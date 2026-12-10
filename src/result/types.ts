import type { AnyBaseError } from "@/error/classes/base";
import type { BaseResultDetails } from "@/result/schemas";

export interface ResultDetails extends BaseResultDetails {
  children?: Result<unknown, AnyBaseError>[];
}

export interface Success<TData> extends ResultDetails {
  success: true;
  data: TData;
}

export interface Failure<TError extends AnyBaseError> extends ResultDetails {
  success: false;
  error: TError;
}

export type Result<TData, TError extends AnyBaseError> =
  | Success<TData>
  | Failure<TError>;

export type AsyncResult<TData, TError extends AnyBaseError> = Promise<
  Result<TData, TError>
>;
