import { scope } from "arktype";

import { AnyBaseErrorCoreSchema } from "@/error/kinds/base/core";

const DetailedResultModule = scope({
  ResultDetailsSchema: {
    source: "string.nonblank",
    input: "unknown",
    "perf?": {
      start: "number",
      end: "number",
      duration: "number",
    },
    "children?": "AnyDetailedResultSchema[]",
  },
  AnyDetailedSuccessSchema: {
    "...": "ResultDetailsSchema",
    success: "true",
    data: "unknown",
  },
  AnyDetailedFailureSchema: {
    "...": "ResultDetailsSchema",
    success: "false",
    error: AnyBaseErrorCoreSchema,
  },
  AnyDetailedResultSchema:
    "AnyDetailedSuccessSchema | AnyDetailedFailureSchema",
}).export();

export const ResultDetailsSchema = DetailedResultModule.ResultDetailsSchema;
export type ResultDetails = typeof ResultDetailsSchema.infer;

export const AnyDetailedSuccessSchema =
  DetailedResultModule.AnyDetailedSuccessSchema;
export type AnyDetailedSuccess = typeof AnyDetailedSuccessSchema.infer;

export const AnyDetailedFailureSchema =
  DetailedResultModule.AnyDetailedFailureSchema;
export type AnyDetailedFailure = typeof AnyDetailedFailureSchema.infer;

export const AnyDetailedResultSchema =
  DetailedResultModule.AnyDetailedResultSchema;
export type AnyDetailedResult = typeof AnyDetailedResultSchema.infer;
