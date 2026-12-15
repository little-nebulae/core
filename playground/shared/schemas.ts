import type { Tagged } from "type-fest";

import { CompactNoteAlreadyExistedErrorSchema } from "@playground/shared/errors";
import { type } from "arktype";

import { IsoStringSchema } from "@/index";
import {
  FailureSchema,
  SuccessSchema,
  UnexpectedFailureSchema,
  ValidationFailureSchema,
} from "@/result/schemas";

export type NoteTitle = Tagged<string, "NoteTitle">;
export const NoteTitleSchema = type("string.nonblank <= 100").as<NoteTitle>();
export const NoteContentSchema = type("string.nonblank <= 10000");
export const NoteSchema = type({
  title: NoteTitleSchema,
  content: NoteContentSchema,
  createdAt: IsoStringSchema,
  updatedAt: IsoStringSchema,
});
export type Note = typeof NoteSchema.infer;

export const NewNoteSchema = NoteSchema.pick("title", "content");
export type NewNote = typeof NewNoteSchema.infer;

export const NoteAlreadyExistedFailureSchema = FailureSchema(
  CompactNoteAlreadyExistedErrorSchema,
);
export const CreateNewNoteSuccessSchema = SuccessSchema(NoteSchema);
export const CreateNewNoteResultSchema = type.or(
  ValidationFailureSchema,
  NoteAlreadyExistedFailureSchema,
  UnexpectedFailureSchema,
  CreateNewNoteSuccessSchema,
);
