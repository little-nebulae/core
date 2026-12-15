import { type } from "arktype";

import { AnyCompactBaseErrorSchema } from "@/error/classes/base";
import { CompactUnexpectedErrorSchema } from "@/error/classes/unexpected";
import { CompactValidationErrorSchema } from "@/error/classes/validation";

export const SuccessSchema = type("<tData>", {
  success: "true",
  data: "tData",
});

export const AnySuccessSchema = SuccessSchema("unknown");
export type AnySuccess = typeof AnySuccessSchema.infer;

export const FailureSchema = type.generic([
  "tError",
  AnyCompactBaseErrorSchema,
])({
  success: "false",
  error: "tError",
});

export const AnyFailureSchema = FailureSchema(AnyCompactBaseErrorSchema);
export type AnyFailure = typeof AnyFailureSchema.infer;

export const ValidationFailureSchema = FailureSchema(
  CompactValidationErrorSchema,
);

export const UnexpectedFailureSchema = FailureSchema(
  CompactUnexpectedErrorSchema,
);
