import { db } from "@playground/api/db";
import {
  CreateNewNoteSuccessSchema,
  CreateNewNoteUnexpectedFailureSchema,
  CreateNewNoteValidationFailureSchema,
  NewNoteSchema,
  NoteCodec,
  NoteSchema,
} from "@playground/shared/schemas";
import { ArkErrors, flatMessagesByPath } from "arktype";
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
        const validationFailure = CreateNewNoteValidationFailureSchema.from({
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: output.summary,
            issues: flatMessagesByPath(output),
          },
        });
        return context.json(validationFailure, 422);
      }
      const newNote = output;
      return newNote;
    }),
    (context) => {
      const newNote = context.req.valid("json");
      const note = NoteSchema.assert({
        ...newNote,
        id: generateUuidV7(),
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      db.notes.set(note.id, note);

      const output = NoteCodec.encode(note);
      if (output instanceof ArkErrors) {
        console.error(output.summary);
        const unexpectedFailure = CreateNewNoteUnexpectedFailureSchema.from({
          success: false,
          error: {
            code: "UNEXPECTED_ERROR",
            message: "Something went wrong.",
          },
        });
        return context.json(unexpectedFailure, 500);
      }

      const success = CreateNewNoteSuccessSchema.from({
        success: true,
        data: output,
      });
      return context.json(success, 201);
    },
  );
