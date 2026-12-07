import type { Except } from "type-fest";

import type { AnyBaseError } from "@/error/classes/base";
import type { AsyncResult, Result, ResultDetails } from "@/result/types";

import { createFailure, createSuccess } from "@/result/utils/create";

export function produceResult<TData, TError extends AnyBaseError>({
  tryFn,
  catchFn,
  details,
  measurePerf = false,
}: {
  tryFn: () => TData;
  catchFn: (error: unknown) => TError;
  details: Except<ResultDetails, "perf">;
  measurePerf?: boolean;
}): Result<TData, TError> {
  const start = measurePerf ? performance.now() : undefined;
  try {
    const data = tryFn();
    if (start !== undefined) {
      const end = performance.now();
      const duration = end - start;
      return createSuccess({
        ...details,
        data,
        perf: { start, end, duration },
      });
    }
    return createSuccess({ ...details, data });
  } catch (error) {
    if (start !== undefined) {
      const end = performance.now();
      const duration = end - start;
      return createFailure({
        ...details,
        error: catchFn(error),
        perf: { start, end, duration },
      });
    }
    return createFailure({ ...details, error: catchFn(error) });
  }
}

export async function produceAsyncResult<TData, TError extends AnyBaseError>({
  tryFn,
  catchFn,
  details,
  measurePerf = false,
}: {
  tryFn: () => Promise<TData>;
  catchFn: (error: unknown) => TError;
  details: Except<ResultDetails, "perf">;
  measurePerf?: boolean;
}): AsyncResult<TData, TError> {
  const start = measurePerf ? performance.now() : undefined;
  try {
    const data = await tryFn();
    if (start !== undefined) {
      const end = performance.now();
      const duration = end - start;
      return createSuccess({
        ...details,
        data,
        perf: { start, end, duration },
      });
    }
    return createSuccess({ ...details, data });
  } catch (error) {
    if (start !== undefined) {
      const end = performance.now();
      const duration = end - start;
      return createFailure({
        ...details,
        error: catchFn(error),
        perf: { start, end, duration },
      });
    }
    return createFailure({ ...details, error: catchFn(error) });
  }
}
