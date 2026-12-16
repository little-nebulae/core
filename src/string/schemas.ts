import type { Tagged } from "type-fest";

import { type } from "arktype";

export type NonBlankStringTagName = "NonBlankString";
export type NonBlankString = Tagged<string, NonBlankStringTagName>;
export const NonBlankStringSchema =
  type("string.nonblank").as<NonBlankString>();
