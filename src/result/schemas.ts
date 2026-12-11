import { type } from "arktype";

export const SuccessSchema = type("<tData>", {
  success: "true",
  data: "tData",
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
