import type { Tagged } from "type-fest";

export type ValidDateTagName = "ValidDate";
export type ValidDate = Tagged<Date, ValidDateTagName>;

export type ISOStringTagName = "ISOString";
export type ISOString = Tagged<string, ISOStringTagName>;
