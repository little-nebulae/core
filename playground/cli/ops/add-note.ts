import type { NoteAlreadyExistedError } from "@playground/shared/errors";
import type { NewNote, Note } from "@playground/shared/schemas";

import type { UnexpectedError } from "@/error/classes/unexpected";
import type { DetailedResult, ResultDetails } from "@/result/types/detailed";

import { IsoStringSchema } from "@/date/schemas";
import { createDetailedSuccess } from "@/result/utils/detailed/create";

export function addNote(
  newNote: NewNote,
): DetailedResult<Note, NoteAlreadyExistedError | UnexpectedError> {
  const details = {
    source: "playground/cli/ops/list-notes.ts",
    input: newNote,
  } satisfies ResultDetails;

  // Mock
  const now = IsoStringSchema.assert(new Date().toISOString());
  return createDetailedSuccess({
    ...details,
    data: { ...newNote, createdAt: now, updatedAt: now },
  });
}
