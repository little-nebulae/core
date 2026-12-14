import type { Tagged } from "type-fest";

import { type } from "arktype";
import { codec } from "arktype/codecs";

import type { Uuid } from "@/uuid/types";

import { ValidDateSchema } from "@/date/schemas";
import {
  convertValidDateToIsoString,
  IsoStringSchema,
  UNEXPECTED_ERROR_ENUM,
  UuidV7Schema,
  VALIDATION_ERROR_ENUM,
  ValidDateToISOStringCodec,
} from "@/index";

export type NoteIdTagName = "NoteId";
export type NoteId = Tagged<Uuid<"7">, NoteIdTagName>;
export const NoteIdSchema = UuidV7Schema.as<NoteId>();

export const NoteSchema = type({
  id: NoteIdSchema,
  name: "string.nonblank <= 100",
  content: "string.nonblank <= 10000",
  createdAt: ValidDateSchema,
  updatedAt: ValidDateSchema,
});
export type Note = typeof NoteSchema.infer;

export const EncodedNoteSchema = type({
  "...": NoteSchema.omit("createdAt", "updatedAt"),
  createdAt: IsoStringSchema,
  updatedAt: IsoStringSchema,
});
export type EncodedNote = typeof EncodedNoteSchema.infer;

export const NoteCodec = codec(EncodedNoteSchema, NoteSchema, {
  decode: (encodedNote) => ({
    ...encodedNote,
    createdAt: ValidDateToISOStringCodec.from(encodedNote.createdAt),
    updatedAt: ValidDateToISOStringCodec.from(encodedNote.updatedAt),
  }),
  encode: (note) => ({
    ...note,
    createdAt: convertValidDateToIsoString(note.createdAt),
    updatedAt: convertValidDateToIsoString(note.updatedAt),
  }),
});

export const NewNoteSchema = NoteSchema.pick("name", "content");
export type NewNote = typeof NewNoteSchema.infer;

export const CreateNewNoteValidationErrorResponseBodySchema = type({
  success: "false",
  error: {
    name: type.unit(VALIDATION_ERROR_ENUM.NAME),
    code: type.unit(VALIDATION_ERROR_ENUM.CODE),
    message: "string.nonblank",
  },
});
export const CreateNewNoteUnexpectedErrorResponseBodySchema = type({
  success: "false",
  error: {
    name: type.unit(UNEXPECTED_ERROR_ENUM.NAME),
    code: type.unit(UNEXPECTED_ERROR_ENUM.CODE),
    message: "string.nonblank",
  },
});
export const CreateNewNoteSuccessfulResponseBodySchema = type({
  success: "true",
  data: EncodedNoteSchema,
});
export const CreateNewNoteResponseBodySchema = type.or(
  CreateNewNoteValidationErrorResponseBodySchema,
  CreateNewNoteUnexpectedErrorResponseBodySchema,
  CreateNewNoteSuccessfulResponseBodySchema,
);
