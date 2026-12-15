import type { ValidDate } from "@/date/types";

import { InvalidDateError } from "@/date/errors";
import { IsoStringSchema } from "@/date/schemas";
import { UnexpectedError } from "@/error/classes/unexpected";
import { composeErrorMessage } from "@/error/utils/compose-error-message";
import { produceDetailedResult } from "@/result/utils/detailed/produce";

export function convertValidDateToIsoString(validDate: ValidDate) {
  return IsoStringSchema.assert(validDate.toISOString());
}

export function convertDateToIsoString(
  date: Date,
  { measurePerf = false }: { measurePerf?: boolean } = {},
) {
  return produceDetailedResult({
    tryFn: () => IsoStringSchema.assert(date.toISOString()),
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
