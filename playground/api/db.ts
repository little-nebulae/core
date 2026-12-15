import type { NewNote, Note, NoteTitle } from "@playground/shared/schemas";

import { NoteAlreadyExistedError } from "@playground/shared/errors";

import type { DetailedResult, ResultDetails } from "@/result/types/detailed";

import { IsoStringSchema } from "@/date/schemas";
import { UnexpectedError } from "@/error/classes/unexpected";
import { composeErrorMessage } from "@/error/utils/compose-error-message";
import {
  createDetailedFailure,
  createDetailedSuccess,
} from "@/result/utils/detailed/create";

type Db = {
  notes: Map<NoteTitle, Note>;
};

const db: Db = {
  notes: new Map<NoteTitle, Note>(),
};

export function insertNewNote(
  newNote: NewNote,
): DetailedResult<Note, NoteAlreadyExistedError | UnexpectedError> {
  const details = {
    source: "playground/api/db.ts",
    input: newNote,
  } satisfies ResultDetails;

  try {
    if (db.notes.has(newNote.title)) {
      return createDetailedFailure({
        ...details,
        error: new NoteAlreadyExistedError(),
      });
    }

    const now = IsoStringSchema.assert(new Date().toISOString());
    const note = { ...newNote, createdAt: now, updatedAt: now };
    db.notes.set(note.title, note);
    return createDetailedSuccess({
      ...details,
      data: note,
    });
  } catch (error) {
    return createDetailedFailure({
      ...details,
      error: new UnexpectedError({
        message: composeErrorMessage({ operation: "insert new note" }),
        cause: error,
      }),
    });
  }
}
