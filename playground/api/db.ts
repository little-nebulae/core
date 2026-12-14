import type { NewNote, Note, NoteId } from "@playground/shared/schemas";

import { NoteSchema } from "@playground/shared/schemas";

import { generateUuidV7 } from "@/uuid/utils";

type Db = {
  notes: Map<NoteId, Note>;
};

const db: Db = {
  notes: new Map<NoteId, Note>(),
};

export function insertNewNote(newNote: NewNote) {
  const note = NoteSchema.assert({
    ...newNote,
    id: generateUuidV7(),
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  db.notes.set(note.id, note);
  return note;
}
