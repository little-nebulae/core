import type { Except } from "type-fest";

import { expectTypeOf, test } from "vitest";

import type { LogDetailsBase, LogDetails } from "@/log/schemas";
import type { ResultDetails } from "@/result/types/detailed";

test("LogDetails type without the children prop should be equal to LogDetailsBase type without the children prop", () => {
  type Actual = Except<LogDetails, "children">;
  type Expected = Except<LogDetailsBase, "children">;

  expectTypeOf<Actual>().toEqualTypeOf<Expected>();
});

test("LogDetails type's children prop should be equal to ResultDetails type's children prop", () => {
  type Actual = Pick<LogDetails, "children">;
  type Expected = Pick<ResultDetails, "children">;

  expectTypeOf<Actual>().toEqualTypeOf<Expected>();
});
