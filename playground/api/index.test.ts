import { api } from "@playground/api";
import {
  CreateNewNoteValidationErrorResponseBodySchema,
  NewNoteSchema,
} from "@playground/shared/schemas";
import { ArkErrors } from "arktype";
import assert from "assert";
import { testClient } from "hono/testing";
import { describe, expect, test } from "vitest";

const client = testClient(api);

describe("Create new note endpoint", async () => {
  test("should respond with a validation error on invalid new note data", async () => {
    const invalidNewNote = { name: "", content: "$".repeat(20_000) };
    const expectedValidationOutput = NewNoteSchema(invalidNewNote);
    assert(expectedValidationOutput instanceof ArkErrors);

    const response = await client.notes.$post({ json: invalidNewNote });
    const body = await response.json();

    expect(response.status).toBe(422);
    const validBody =
      CreateNewNoteValidationErrorResponseBodySchema.assert(body);
    expect(validBody.error.message).toBe(expectedValidationOutput.summary);
  });
});
