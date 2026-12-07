import type { ValidDate } from "@/date/types";

import { InvalidDateError } from "@/date/errors";
import { ISOStringSchema } from "@/date/schemas";
import { UnexpectedError } from "@/error/classes/unexpected";
import { composeErrorMessage } from "@/error/utils/compose-error-message";
import { produceResult } from "@/result/utils/produce";

export function convertValidDateToISOString(validDate: ValidDate) {
  return ISOStringSchema.assert(validDate.toISOString());
}

export function convertDateToISOString(
  date: Date,
  { measurePerf = false }: { measurePerf?: boolean } = {},
) {
  return produceResult({
    tryFn: () => ISOStringSchema.assert(date.toISOString()),
    catchFn: (error) => {
      const operation = "convert date to ISO string";
      if (error instanceof RangeError) {
        return new InvalidDateError({
          message: composeErrorMessage({
            operation,
            reason: "date is invalid",
          }),
          cause: error,
        });
      }
      return new UnexpectedError({
        message: composeErrorMessage({ operation }),
        cause: error,
      });
    },
    details: { input: { date }, source: "src/std/date/utils.ts" },
    measurePerf,
  });
}
