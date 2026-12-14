import type { Note, NoteId } from "@playground/shared/schemas";

type Db = {
  notes: Map<NoteId, Note>;
};

export const db: Db = {
  notes: new Map<NoteId, Note>(),
};
