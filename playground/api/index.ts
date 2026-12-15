import { addNote } from "@playground/api/db";
import {
  CreateNewNoteSuccessSchema,
  NewNoteSchema,
  NoteAlreadyExistedFailureSchema,
} from "@playground/shared/schemas";
import { ArkErrors, flatMessagesByPath } from "arktype";
import { Hono } from "hono";
import { validator } from "hono/validator";

import {
  UnexpectedFailureSchema,
  ValidationFailureSchema,
} from "@/result/schemas/index";

export const api = new Hono()
  .get("/", (c) => c.text("Hello Node.js!"))
  .post(
    "/notes",
    validator("json", (value, context) => {
      const output = NewNoteSchema(value);
      if (output instanceof ArkErrors) {
        const validationFailure = ValidationFailureSchema.from({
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
      const addNoteResult = addNote(newNote);

      if (!addNoteResult.success) {
        const addNoteError = addNoteResult.error;
        if (addNoteError.code === "NOTE_ALREADY_EXISTED_ERROR") {
          const noteAlreadyExistedFailure =
            NoteAlreadyExistedFailureSchema.from({
              success: false,
              error: {
                code: addNoteError.code,
                message: addNoteError.message,
              },
            });
          return context.json(noteAlreadyExistedFailure, 409);
        }
        const unexpectedFailure = UnexpectedFailureSchema.from({
          success: false,
          error: {
            code: addNoteError.code,
            message: addNoteError.message,
          },
        });
        return context.json(unexpectedFailure, 500);
      }

      const note = addNoteResult.data;
      const success = CreateNewNoteSuccessSchema.from({
        success: true,
        data: note,
      });
      return context.json(success, 201);
    },
  );

export type Api = typeof api;
