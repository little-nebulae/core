import { codec } from "arktype/codecs";

import { IsoStringSchema, ValidDateSchema } from "@/date/schemas";
import { convertValidDateToIsoString } from "@/date/utils";

export const ValidDateToISOStringCodec = codec(
  IsoStringSchema,
  ValidDateSchema,
  {
    decode: (isoString) => ValidDateSchema.assert(new Date(isoString)),
    encode: (validDate) => convertValidDateToIsoString(validDate),
  },
);
