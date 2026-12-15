import type { Tagged } from "type-fest";

import { type } from "arktype";

import type { Uuid } from "@/uuid/types";

import { IsoStringSchema, UuidV7Schema } from "@/index";
import {
  SuccessSchema,
  UnexpectedFailureSchema,
  ValidationFailureSchema,
} from "@/result/schemas/index";

export type NoteIdTagName = "NoteId";
export type NoteId = Tagged<Uuid<"7">, NoteIdTagName>;
export const NoteIdSchema = UuidV7Schema.as<NoteId>();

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

export const CreateNewNoteSuccessSchema = SuccessSchema(NoteSchema);
export const CreateNewNoteResultSchema = type.or(
  ValidationFailureSchema,
  UnexpectedFailureSchema,
  CreateNewNoteSuccessSchema,
);
