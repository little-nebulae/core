import type { ISOString, ValidDate } from "@/date/types";

import { InvalidDateError } from "@/date/errors";
import { UnexpectedError } from "@/error/classes/unexpected";
import { composeErrorMessage } from "@/error/utils/compose-error-message";
import { produceResult } from "@/result/utils/produce";

export function convertValidDateToISOString(validDate: ValidDate) {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return validDate.toISOString() as ISOString;
}

export function convertDateToISOString(
  date: Date,
  { measurePerf = false }: { measurePerf?: boolean } = {},
) {
  return produceResult({
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    tryFn: () => date.toISOString() as ISOString,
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
