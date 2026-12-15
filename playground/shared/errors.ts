import { type } from "arktype";

import { BaseError, CompactBaseErrorSchema } from "@/error/classes/base";
import { composeErrorMessage } from "@/error/utils/compose-error-message";

export const NOTE_ALREADY_EXISTED_ERROR_CODE = "NOTE_ALREADY_EXISTED_ERROR";
export class NoteAlreadyExistedError extends BaseError<null> {
  readonly name = "NoteAlreadyExistedError";
  readonly code = NOTE_ALREADY_EXISTED_ERROR_CODE;

  constructor() {
    super({
      message: composeErrorMessage({
        operation: "insert new note",
        reason: "a note with the same title already existed",
      }),
      cause: null,
    });
  }
}
export const CompactNoteAlreadyExistedErrorSchema = CompactBaseErrorSchema(
  type.unit(NOTE_ALREADY_EXISTED_ERROR_CODE),
);
