import type { AnyBaseError } from "@/error/classes/base";
import type {
  AsyncResult,
  Failure,
  Result,
  ResultDetails,
} from "@/result/types";

import { BaseError } from "@/error/classes/base";

export const UNWRAPPED_ERROR_CODE = "UNWRAPPED_ERROR";
export type UnwrappedErrorCode = typeof UNWRAPPED_ERROR_CODE;

export class UnwrappedError extends BaseError<
  UnwrappedErrorCode,
  AnyBaseError
> {
  readonly code = UNWRAPPED_ERROR_CODE;
  readonly details: ResultDetails & { success: false };

  constructor(failure: Failure<AnyBaseError>) {
    const { error, ...details } = failure;
    super(error.message, error);
    this.name = "UnwrappedError";
    this.details = details;
  }
}

export function unwrapResult<TData>(result: Result<TData, AnyBaseError>) {
  if (!result.success) {
    throw new UnwrappedError(result);
  }
  return result;
}

export async function unwrapAsyncResult<TData>(
  asyncResult: AsyncResult<TData, AnyBaseError>,
) {
  return unwrapResult(await asyncResult);
}
