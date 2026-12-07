import { v4, v7 } from "uuid";

import { UUIDV4Schema, UUIDV7Schema } from "@/uuid/schemas";

export function generateUUIDV4() {
  return UUIDV4Schema.assert(v4());
}

export function generateUUIDV7() {
  return UUIDV7Schema.assert(v7());
}
