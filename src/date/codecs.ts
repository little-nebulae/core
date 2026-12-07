import { codec } from "arktype/codecs";

import { ISOStringSchema, ValidDateSchema } from "@/date/schemas";
import { convertValidDateToISOString } from "@/date/utils";

export const ValidDateToISOStringCodec = codec(
  ISOStringSchema,
  ValidDateSchema,
  {
    decode: (isoString) => ValidDateSchema.assert(new Date(isoString)),
    encode: (validDate) => convertValidDateToISOString(validDate),
  },
);
