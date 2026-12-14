import { db } from "@playground/api/db";
import {
  CreateNewNoteSuccessfulResponseBodySchema,
  CreateNewNoteUnexpectedErrorResponseBodySchema,
  CreateNewNoteValidationErrorResponseBodySchema,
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
        const body = CreateNewNoteValidationErrorResponseBodySchema.from({
          success: false,
          error: {
            name: "ValidationError",
            code: "VALIDATION_ERROR",
            message: output.summary,
          },
        });
        return context.json(body, 422);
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
        const body = CreateNewNoteUnexpectedErrorResponseBodySchema.from({
          success: false,
          error: {
            name: "UnexpectedError",
            code: "UNEXPECTED_ERROR",
            message: "Something went wrong.",
          },
        });
        return context.json(body, 500);
      }

      const body = CreateNewNoteSuccessfulResponseBodySchema.from({
        success: true,
        data: output,
      });
      return context.json(body, 201);
    },
  );
