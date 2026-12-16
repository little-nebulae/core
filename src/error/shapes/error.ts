import { type } from "arktype";

import { NonBlankStringSchema } from "@/string/schemas";

export const NarrowErrorSchema = type
  .declare<Error, { assignable: true }>()
  .type({
    name: NonBlankStringSchema,
    message: NonBlankStringSchema,
    "cause?": "unknown",
    "stack?": NonBlankStringSchema,
  });
