import type { ArkErrors } from "arktype";
import type { Options } from "serialize-error";

import { flatMessagesByPath } from "arktype";

import type { FlatArkErrorMessagesByPath } from "@/arktype/schemas";
import type { ValidationErrorCode } from "@/error/kinds/validation/code";
import type { ValidationErrorCore } from "@/error/kinds/validation/core";
import type { SerializedValidationError } from "@/error/kinds/validation/serialized";

import { BaseError } from "@/error/kinds/base";
import { VALIDATION_ERROR_CODE } from "@/error/kinds/validation/code";
import { serializeUnknownError } from "@/error/utils/serialize-error";

export class ValidationError
  extends BaseError<ValidationErrorCode, ArkErrors, FlatArkErrorMessagesByPath>
  implements ValidationErrorCore
{
  readonly code = VALIDATION_ERROR_CODE;

  constructor({ message, cause }: { message?: string; cause: ArkErrors }) {
    super({
      message: message ?? cause.summary,
      cause,
      meta: flatMessagesByPath(cause),
    });
    this.name = "ValidationError";
  }

  serialize({
    maxDepth = 100,
    useToJSON = false,
  }: Options = {}): SerializedValidationError {
    return {
      name: this.name,
      message: this.message,
      cause: serializeUnknownError(this.cause, { maxDepth, useToJSON }),
      stack: this.stack ?? "",
      code: this.code,
      meta: this.meta,
    };
  }
}
