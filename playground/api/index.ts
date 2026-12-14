import { NewNoteSchema } from "@playground/shared/schemas";
import { ArkErrors } from "arktype";
import { Hono } from "hono";
import { validator } from "hono/validator";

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
  );
