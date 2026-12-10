import { v4, v7 } from "uuid";

import { UuidV4Schema, UuidV7Schema } from "@/uuid/schemas";

export function generateUuidV4() {
  return UuidV4Schema.assert(v4());
}

export function generateUuidV7() {
  return UuidV7Schema.assert(v7());
}
