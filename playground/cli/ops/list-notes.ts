import type { Note } from "@playground/shared/schemas";

import type { UnexpectedError } from "@/error/classes/unexpected";
import type { DetailedResult, ResultDetails } from "@/result/types/detailed";

import { createDetailedSuccess } from "@/result/utils/detailed/create";

export function listNotes(): DetailedResult<Note[], UnexpectedError> {
  const details = {
    source: "playground/cli/ops/list-notes.ts",
    input: null,
  } satisfies ResultDetails;

  // Mock
  return createDetailedSuccess({ ...details, data: [] });
}
