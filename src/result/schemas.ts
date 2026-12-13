import { type } from "arktype";

import { AnyFlatErrorSchema } from "@/error/schemas";

export const SuccessSchema = type("<tData>", {
  success: "true",
  data: "tData",
});

export const FailureSchema = type.generic(["tError", AnyFlatErrorSchema])({
  success: "false",
  error: "tError",
});

export const BaseResultDetailsSchema = type({
  source: "string",
  input: "unknown",
  "perf?": {
    start: "number",
    end: "number",
    duration: "number",
  },
});
export type BaseResultDetails = typeof BaseResultDetailsSchema.infer;
