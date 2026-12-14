import { type } from "arktype";

import { BaseError } from "@/error/classes/base";

export const PerformanceDetailsSchema = type({
  start: "number",
  end: "number",
  duration: "number",
});

export const ResultDetailsBaseSchema = type({
  source: "string.nonblank",
  input: "unknown",
  "perf?": PerformanceDetailsSchema,
  "children?": "unknown[]",
});

export const DetailedSuccessBaseSchema = type({
  "...": ResultDetailsBaseSchema,
  success: "true",
  data: "unknown",
});

export const DetailedFailureBaseSchema = type({
  "...": ResultDetailsBaseSchema,
  success: "false",
  error: type.instanceOf(BaseError),
});
