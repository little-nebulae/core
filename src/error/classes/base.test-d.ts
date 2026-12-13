import { expectTypeOf, test } from "vitest";

import type { AnyBaseErrorObjectSchema, BaseError } from "@/error/classes/base";

test("AnyBaseErrorObjectSchema's inferred type should be equal to type of BaseError class", () => {
  type Actual = typeof AnyBaseErrorObjectSchema.infer;
  type Expected = BaseError;

  expectTypeOf<Actual>().toEqualTypeOf<Expected>();
});
