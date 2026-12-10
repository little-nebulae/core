import { type } from "arktype";

import type { IsoString, ValidDate } from "@/date/types";

export const ValidDateSchema = type("Date").as<ValidDate>();

export const IsoStringSchema = type("string.date.iso").as<IsoString>();
