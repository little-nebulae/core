import {
  SerializedBaseErrorMetaSchema,
  SerializedBaseErrorSchema,
} from "@/error/kinds/base/serialized";
import { UnexpectedErrorCodeSchema } from "@/error/kinds/unexpected/core";
import { JsonValueSchema } from "@/json/schemas/value";

export const SerializedUnexpectedErrorSchema = SerializedBaseErrorSchema(
  UnexpectedErrorCodeSchema,
  JsonValueSchema,
  SerializedBaseErrorMetaSchema,
);
export type SerializedUnexpectedError =
  typeof SerializedUnexpectedErrorSchema.infer;
