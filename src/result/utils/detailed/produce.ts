import type { Except } from "type-fest";

import type { AnyBaseError } from "@/error/classes/base";
import type {
  AsyncDetailedResult,
  DetailedResult,
  ResultDetails,
} from "@/result/types/detailed";

import {
  createDetailedFailure,
  createDetailedSuccess,
} from "@/result/utils/detailed/create";

export function produceDetailedResult<TData, TError extends AnyBaseError>({
  tryFn,
  catchFn,
  details,
  measurePerf = false,
}: {
  tryFn: () => TData;
  catchFn: (error: unknown) => TError;
  details: Except<ResultDetails, "perf">;
  measurePerf?: boolean;
}): DetailedResult<TData, TError> {
  const start = measurePerf ? performance.now() : undefined;
  try {
    const data = tryFn();
    if (start !== undefined) {
      const end = performance.now();
      const duration = end - start;
      return createDetailedSuccess({
        ...details,
        data,
        perf: { start, end, duration },
      });
    }
    return createDetailedSuccess({ ...details, data });
  } catch (error) {
    if (start !== undefined) {
      const end = performance.now();
      const duration = end - start;
      return createDetailedFailure({
        ...details,
        error: catchFn(error),
        perf: { start, end, duration },
      });
    }
    return createDetailedFailure({ ...details, error: catchFn(error) });
  }
}

export async function produceAsyncDetailedResult<
  TData,
  TError extends AnyBaseError,
>({
  tryFn,
  catchFn,
  details,
  measurePerf = false,
}: {
  tryFn: () => Promise<TData>;
  catchFn: (error: unknown) => TError;
  details: Except<ResultDetails, "perf">;
  measurePerf?: boolean;
}): AsyncDetailedResult<TData, TError> {
  const start = measurePerf ? performance.now() : undefined;
  try {
    const data = await tryFn();
    if (start !== undefined) {
      const end = performance.now();
      const duration = end - start;
      return createDetailedSuccess({
        ...details,
        data,
        perf: { start, end, duration },
      });
    }
    return createDetailedSuccess({ ...details, data });
  } catch (error) {
    if (start !== undefined) {
      const end = performance.now();
      const duration = end - start;
      return createDetailedFailure({
        ...details,
        error: catchFn(error),
        perf: { start, end, duration },
      });
    }
    return createDetailedFailure({ ...details, error: catchFn(error) });
  }
}
