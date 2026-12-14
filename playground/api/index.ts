import { db } from "@playground/api/db";
import {
  NewNoteSchema,
  NoteCodec,
  NoteSchema,
} from "@playground/shared/schemas";
import { ArkErrors } from "arktype";
import { Hono } from "hono";
import { validator } from "hono/validator";

import { generateUuidV7 } from "@/index";

export const api = new Hono()
  .get("/", (c) => c.text("Hello Node.js!"))
  .post(
    "/notes",
    validator("json", (value, context) => {
      const output = NewNoteSchema(value);
      if (output instanceof ArkErrors) {
        return context.json(output.toJSON(), 422);
      }
      return { newNote: output };
    }),
    (context) => {
      const { newNote } = context.req.valid("json");
      const note = NoteSchema.assert({
        ...newNote,
        id: generateUuidV7(),
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      db.notes.set(note.id, note);

      const encodedNote = NoteCodec.encode(note);
      if (encodedNote instanceof ArkErrors) {
        console.error(encodedNote.summary);
        return context.json("Something went wrong", 500);
      }
      return context.json(encodedNote, 201);
    },
  );
