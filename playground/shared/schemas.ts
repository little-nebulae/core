import type { Tagged } from "type-fest";

import { type } from "arktype";
import { codec } from "arktype/codecs";

import type { Uuid } from "@/uuid/types";

import { ValidDateSchema } from "@/date/schemas";
import {
  CompactUnexpectedErrorSchema,
  CompactValidationErrorSchema,
  convertValidDateToIsoString,
  IsoStringSchema,
  UuidV7Schema,
  ValidDateToISOStringCodec,
} from "@/index";
import { FailureSchema, SuccessSchema } from "@/result/schemas/index";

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

export const CreateNewNoteValidationFailureSchema = FailureSchema(
  CompactValidationErrorSchema(NewNoteSchema.keyof()),
);
export const CreateNewNoteUnexpectedFailureSchema = FailureSchema(
  CompactUnexpectedErrorSchema,
);
export const CreateNewNoteSuccessSchema = SuccessSchema(EncodedNoteSchema);
export const CreateNewNoteResultSchema = type.or(
  CreateNewNoteValidationFailureSchema,
  CreateNewNoteUnexpectedFailureSchema,
  CreateNewNoteSuccessSchema,
);
