import type { Tagged } from "type-fest";

import { type } from "arktype";

import type { ResultDetails } from "@/result/types";
import type { Uuid } from "@/uuid/types";

import { IsoStringSchema } from "@/date/schemas";
import { LOG_LEVEL_ENUM } from "@/log/constants";
import { BaseResultDetailsSchema } from "@/result/schemas";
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

export const BaseLogDetailsSchema = type({
  "...": BaseResultDetailsSchema,
  id: LogIdSchema,
  level: LogLevelSchema,
  context: LogContextSchema,
  output: "unknown",
});
export type BaseLogDetails = typeof BaseLogDetailsSchema.infer;

export interface LogDetails extends BaseLogDetails, ResultDetails {}
