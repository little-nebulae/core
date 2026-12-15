import type { AnyBaseError } from "@/error/classes/base";
import type {
  DetailedFailureBase,
  DetailedSuccessBase,
  ResultDetailsBase,
} from "@/result/schemas/detailed";

export type ChildrenDetails = DetailedResult<unknown, AnyBaseError>[];

export interface ResultDetails extends ResultDetailsBase {
  children?: ChildrenDetails;
}

export interface DetailedSuccess<TData> extends DetailedSuccessBase {
  children?: ChildrenDetails;
  data: TData;
}

export interface DetailedFailure<
  TError extends AnyBaseError,
> extends DetailedFailureBase {
  children?: ChildrenDetails;
  error: TError;
}

export type DetailedResult<TData, TError extends AnyBaseError> =
  | DetailedSuccess<TData>
  | DetailedFailure<TError>;

export type AsyncDetailedResult<TData, TError extends AnyBaseError> = Promise<
  DetailedResult<TData, TError>
>;
