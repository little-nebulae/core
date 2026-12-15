import type { NoteTitle } from "@playground/shared/schemas";

import { api } from "@playground/api";
import {
  CreateNewNoteSuccessSchema,
  NewNoteSchema,
  NoteSchema,
} from "@playground/shared/schemas";
import { ArkErrors, flatMessagesByPath } from "arktype";
import assert from "assert";
import { testClient } from "hono/testing";
import { describe, expect, test } from "vitest";

import { ValidationFailureSchema } from "@/result/schemas/index";

const client = testClient(api);

describe("Create new note endpoint", async () => {
  test("should respond with a validation failure on invalid new note data", async () => {
    const invalidNewNote = {
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion
      title: "" as NoteTitle,
      content: "$".repeat(20_000),
    };
    const expectedValidationOutput = NewNoteSchema(invalidNewNote);
    assert(expectedValidationOutput instanceof ArkErrors);

    const response = await client.notes.$post({ json: invalidNewNote });
    const body = await response.json();

    expect(response.status).toBe(422);
    const failure = ValidationFailureSchema.assert(body);
    const error = failure.error;
    expect(error.message).toBe(expectedValidationOutput.summary);
    expect(error.issues).toStrictEqual(
      flatMessagesByPath(expectedValidationOutput),
    );
  });

  test("should respond with a success on valid new note data", async () => {
    const newNote = NewNoteSchema.assert({
      title: "New note",
      content: "This is a new note.",
    });

    const response = await client.notes.$post({ json: newNote });
    const body = await response.json();

    expect(response.status).toBe(201);
    const { data } = CreateNewNoteSuccessSchema.assert(body);
    expect(NoteSchema.allows(data)).toBe(true);
  });
});
