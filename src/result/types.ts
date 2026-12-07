import type { AnyBaseError } from "@/error/classes/base";

export interface ResultDetails {
  source: string;
  input: unknown;
  perf?: {
    start: number;
    end: number;
    duration: number;
  };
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
