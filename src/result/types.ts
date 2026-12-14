import type { AnyBaseError } from "@/error/classes/base";
import type {
  DetailedFailureBase,
  DetailedSuccessBase,
  ResultDetailsBase,
} from "@/result/schemas/detailed";

export type ChildrenDetails = Result<unknown, AnyBaseError>[];

export interface ResultDetails extends ResultDetailsBase {
  children?: ChildrenDetails;
}

export interface Success<TData> extends DetailedSuccessBase {
  children?: ChildrenDetails;
  data: TData;
}

export interface Failure<
  TError extends AnyBaseError,
> extends DetailedFailureBase {
  children?: ChildrenDetails;
  error: TError;
}

export type Result<TData, TError extends AnyBaseError> =
  | Success<TData>
  | Failure<TError>;

export type AsyncResult<TData, TError extends AnyBaseError> = Promise<
  Result<TData, TError>
>;
