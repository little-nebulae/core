import { expectTypeOf, test } from "vitest";

import type {
  UnexpectedError,
  UnexpectedErrorObjectSchema,
} from "@/error/classes/unexpected";

test("UnexpectedErrorObjectSchema's inferred type should be equal to type of UnexpectedError class", () => {
  type Actual = typeof UnexpectedErrorObjectSchema.infer;
  type Expected = UnexpectedError;

  expectTypeOf<Actual>().toEqualTypeOf<Expected>();
});
