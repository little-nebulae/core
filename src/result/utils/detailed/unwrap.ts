import type { AnyBaseError } from "@/error/classes/base";
import type {
  AsyncDetailedResult,
  DetailedFailure,
  DetailedResult,
  ResultDetails,
} from "@/result/types/detailed";

import { BaseError } from "@/error/classes/base";

export const UNWRAPPED_ERROR_CODE = "UNWRAPPED_ERROR";

export class UnwrappedError extends BaseError<AnyBaseError> {
  readonly name = "UnwrappedError";
  readonly code = UNWRAPPED_ERROR_CODE;
  readonly details: ResultDetails & { success: false };

  constructor(failure: DetailedFailure<AnyBaseError>) {
    const { error, ...details } = failure;
    super({ message: error.message, cause: error });
    this.details = details;
  }
}

export function unwrapDetailedResult<TData>(
  result: DetailedResult<TData, AnyBaseError>,
) {
  if (!result.success) {
    throw new UnwrappedError(result);
  }
  return result;
}

export async function unwrapAsyncDetailedResult<TData>(
  asyncResult: AsyncDetailedResult<TData, AnyBaseError>,
) {
  return unwrapDetailedResult(await asyncResult);
}
