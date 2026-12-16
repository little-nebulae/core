import type { SerializedBaseErrorMeta } from "@/error/kinds/base/serialized";
import type { UnexpectedErrorCode } from "@/error/kinds/unexpected/code";
import type { UnexpectedErrorCore } from "@/error/kinds/unexpected/core";
import type { SerializedUnexpectedError } from "@/error/kinds/unexpected/serialized";

import { BaseError } from "@/error/kinds/base";
import { UNEXPECTED_ERROR_CODE } from "@/error/kinds/unexpected/code";
import { serializeUnknownError } from "@/error/utils/serialize-error";

export class UnexpectedError
  extends BaseError<UnexpectedErrorCode, unknown, SerializedBaseErrorMeta>
  implements UnexpectedErrorCore
{
  readonly code = UNEXPECTED_ERROR_CODE;

  constructor({
    message,
    cause,
    meta = null,
  }: {
    message: string;
    cause: unknown;
    meta?: SerializedBaseErrorMeta;
  }) {
    super({ message, cause, meta });
    this.name = "UnexpectedError";
  }

  serialize(): SerializedUnexpectedError {
    return {
      name: this.name,
      message: this.message,
      cause: serializeUnknownError(this.cause),
      stack: this.stack ?? "",
      code: this.code,
      meta: this.meta,
    };
  }
}
