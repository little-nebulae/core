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
