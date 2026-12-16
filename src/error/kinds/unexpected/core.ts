import { BaseErrorCoreSchema } from "@/error/kinds/base/core";
import { SerializedBaseErrorMetaSchema } from "@/error/kinds/base/serialized";
import { UnexpectedErrorCodeSchema } from "@/error/kinds/unexpected/code";

export const UnexpectedErrorCoreSchema = BaseErrorCoreSchema(
  UnexpectedErrorCodeSchema,
  SerializedBaseErrorMetaSchema,
);
export type UnexpectedErrorCore = typeof UnexpectedErrorCoreSchema.infer;
