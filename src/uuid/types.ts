import type { Tagged } from "type-fest";

export type UuidTagName = "Uuid";
export type Uuid<
  TVersion extends "1" | "2" | "3" | "4" | "5" | "6" | "7" | undefined =
    undefined,
> = Tagged<
  `${string}-${string}-${string}-${string}-${string}`,
  UuidTagName,
  TVersion extends undefined ? never : { version: TVersion }
>;
