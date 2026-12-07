import { type } from "arktype";

import type { ISOString, ValidDate } from "@/date/types";

export const ValidDateSchema = type("Date").as<ValidDate>();

export const ISOStringSchema = type("string.date.iso").as<ISOString>();
