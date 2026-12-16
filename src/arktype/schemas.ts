import type { flatMessagesByPath } from "arktype";

import { type } from "arktype";

export const PropertyKeySchema = type
  .declare<PropertyKey>()
  .type("string | number | symbol");

export const UnknownRecordSchema = type("Record<string | symbol, unknown>");

export const FlatArkErrorMessagesByPathSchema = type
  .declare<ReturnType<typeof flatMessagesByPath>>()
  .type("Record<string, string[]>");
