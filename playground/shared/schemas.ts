import type { Tagged } from "type-fest";

import { type } from "arktype";

import type { Uuid } from "@/uuid/types";

import { ValidDateSchema } from "@/date/schemas";
import { UuidV7Schema } from "@/index";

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
