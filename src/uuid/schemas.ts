import { type } from "arktype";

import type { UUID } from "@/uuid/types";

export const UUIDSchema = type("string.uuid").as<UUID>();

export const UUIDV4Schema = type("string.uuid.v4").as<UUID<"4">>();

export const UUIDV7Schema = type("string.uuid.v7").as<UUID<"7">>();
