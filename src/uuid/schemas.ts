import { type } from "arktype";

import type { Uuid } from "@/uuid/types";

export const UuidSchema = type("string.uuid").as<Uuid>();

export const UuidV4Schema = type("string.uuid.v4").as<Uuid<"4">>();

export const UuidV7Schema = type("string.uuid.v7").as<Uuid<"7">>();
