import { type } from "arktype";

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
