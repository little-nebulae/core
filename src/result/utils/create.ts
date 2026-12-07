import type { Except } from "type-fest";

import type { AnyBaseError } from "@/error/classes/base";
import type { Failure, Success } from "@/result/types";

export function createSuccess<TData>({
  data,
  ...details
}: Except<Success<TData>, "success">): Success<TData> {
  return { success: true, data, ...details };
}

export function createFailure<TError extends AnyBaseError>({
  error,
  ...details
}: Except<Failure<TError>, "success">): Failure<TError> {
  return { success: false, error, ...details };
}
