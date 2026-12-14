import { type } from "arktype";

import { AnyCompactBaseErrorSchema } from "@/error/classes/base";

export const SuccessSchema = type("<tData>", {
  success: "true",
  data: "tData",
});

export const FailureSchema = type.generic([
  "tError",
  AnyCompactBaseErrorSchema,
])({
  success: "false",
  error: "tError",
});
