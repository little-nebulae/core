import type { Tagged } from "type-fest";

export type ValidDateTagName = "ValidDate";
export type ValidDate = Tagged<Date, ValidDateTagName>;

export type IsoStringTagName = "ISOString";
export type IsoString = Tagged<string, IsoStringTagName>;
