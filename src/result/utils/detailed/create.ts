import type { Except } from "type-fest";

import type { AnyBaseError } from "@/error/classes/base";
import type { DetailedFailure, DetailedSuccess } from "@/result/types/detailed";

export function createDetailedSuccess<TData>({
  data,
  ...details
}: Except<DetailedSuccess<TData>, "success">): DetailedSuccess<TData> {
  return { success: true, data, ...details };
}

export function createDetailedFailure<TError extends AnyBaseError>({
  error,
  ...details
}: Except<DetailedFailure<TError>, "success">): DetailedFailure<TError> {
  return { success: false, error, ...details };
}
