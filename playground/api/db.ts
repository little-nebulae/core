import type { NewNote, Note, NoteTitle } from "@playground/shared/schemas";

import { IsoStringSchema } from "@/date/schemas";

type Db = {
  notes: Map<NoteTitle, Note>;
};

const db: Db = {
  notes: new Map<NoteTitle, Note>(),
};

export function insertNewNote(newNote: NewNote) {
  const now = IsoStringSchema.assert(new Date().toISOString());
  const note = { ...newNote, createdAt: now, updatedAt: now };
  db.notes.set(note.title, note);
  return note;
}
