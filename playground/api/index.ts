import { insertNewNote } from "@playground/api/db";
import {
  CreateNewNoteSuccessSchema,
  NewNoteSchema,
} from "@playground/shared/schemas";
import { ArkErrors, flatMessagesByPath } from "arktype";
import { Hono } from "hono";
import { validator } from "hono/validator";

import { ValidationFailureSchema } from "@/result/schemas/index";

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
      const note = insertNewNote(newNote);

      const success = CreateNewNoteSuccessSchema.from({
        success: true,
        data: note,
      });
      return context.json(success, 201);
    },
  );
