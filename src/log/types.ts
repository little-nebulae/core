import type { Tagged, ValueOf } from "type-fest";

import type { IsoString } from "@/date/types";
import type { LOG_LEVEL_ENUM } from "@/log/constants";
import type { ResultDetails } from "@/result/types";
import type { UUID } from "@/uuid/types";

export type LogIdTagName = "LogId";
export type LogId = Tagged<UUID<"7">, LogIdTagName>;

export type LogLevel = ValueOf<typeof LOG_LEVEL_ENUM>;

export interface LogContext {
  who: string;
  didWhat: string;
  inWhere?: string;
  atWhen: IsoString;
}

export interface LogDetails extends ResultDetails {
  id: LogId;
  level: LogLevel;
  context: LogContext;
}
