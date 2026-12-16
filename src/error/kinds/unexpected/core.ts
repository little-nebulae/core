import { type } from "arktype";

import {
  BaseErrorCoreSchema,
  BaseErrorMetaSchema,
} from "@/error/kinds/base/core";

export const UNEXPECTED_ERROR_CODE = "UNEXPECTED_ERROR";
export const UnexpectedErrorCodeSchema = type.unit(UNEXPECTED_ERROR_CODE);

export const UnexpectedErrorCoreSchema = BaseErrorCoreSchema(
  UnexpectedErrorCodeSchema,
  BaseErrorMetaSchema,
);
export type UnexpectedErrorCore = typeof UnexpectedErrorCoreSchema.infer;
