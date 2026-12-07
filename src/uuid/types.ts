import type { Tagged } from "type-fest";

export type UUIDTagName = "UUID";
export type UUID<
  TVersion extends "1" | "2" | "3" | "4" | "5" | "6" | "7" | undefined =
    undefined,
> = Tagged<
  `${string}-${string}-${string}-${string}-${string}`,
  UUIDTagName,
  TVersion extends undefined ? never : { version: TVersion }
>;
