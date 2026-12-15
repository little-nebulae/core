import type { Except, Tagged } from "type-fest";

import { type } from "arktype";

import type { ResultDetails } from "@/result/types/detailed";
import type { Uuid } from "@/uuid/types";

import { IsoStringSchema } from "@/date/schemas";
import { LOG_LEVEL_ENUM } from "@/log/constants";
import { ResultDetailsBaseSchema } from "@/result/schemas/detailed";
import { UuidV7Schema } from "@/uuid/schemas";

export type LogIdTagName = "LogId";
export type LogId = Tagged<Uuid<"7">, LogIdTagName>;
export const LogIdSchema = UuidV7Schema.as<LogId>();

export const LogLevelSchema = type.enumerated(...Object.values(LOG_LEVEL_ENUM));
export type LogLevel = typeof LogLevelSchema.infer;

export const LogContextSchema = type({
  who: "string",
  didWhat: "string",
  "inWhere?": "string",
  atWhen: IsoStringSchema,
});
export type LogContext = typeof LogContextSchema.infer;

export const LogDetailsBaseSchema = type({
  "...": ResultDetailsBaseSchema,
  id: LogIdSchema,
  level: LogLevelSchema,
  context: LogContextSchema,
  output: "unknown",
});
export type LogDetailsBase = typeof LogDetailsBaseSchema.infer;

export interface LogDetails
  extends Except<LogDetailsBase, "children">, ResultDetails {}
