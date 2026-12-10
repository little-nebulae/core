import type { LogContext, LogId } from "@/log/schemas";

import { generateUuidV7 } from "@/uuid/utils";

export function generateLogId() {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return generateUuidV7() as LogId;
}

export function composeLogMessage({
  who,
  didWhat,
  inWhere,
  atWhen,
}: LogContext) {
  return `${who} ${didWhat}${inWhere ? " " + inWhere : ""} ${atWhen}.`;
}
