import type { flatMessagesByPath } from "arktype";

import { type } from "arktype";

export const FlatArkErrorsSchema = type
  .declare<ReturnType<typeof flatMessagesByPath>>()
  .type("Record<string, string[]>");
