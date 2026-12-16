import type { flatMessagesByPath } from "arktype";
import type { UnknownRecord } from "type-fest";

import { type } from "arktype";

export const PropertyKeySchema = type
  .declare<PropertyKey>()
  .type("string | number | symbol");

export const UnknownRecordSchema = type
  .declare<UnknownRecord>()
  .type("Record<string, unknown>");

export const FlatArkErrorMessagesByPathSchema = type
  .declare<ReturnType<typeof flatMessagesByPath>>()
  .type("Record<string, string[]>");
