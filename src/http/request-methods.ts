import { type } from "arktype";

export const HTTP_REQUEST_METHOD_ENUM = {
  GET: "GET",
  QUERY: "QUERY",
  POST: "POST",
  DELETE: "DELETE",
  PUT: "PUT",
  PATCH: "PATCH",
  HEAD: "HEAD",
  OPTIONS: "OPTIONS",
  TRACE: "TRACE",
  CONNECT: "CONNECT",
} as const;

export const HttpRequestMethodSchema = type.enumerated(
  ...Object.values(HTTP_REQUEST_METHOD_ENUM),
);

export type HttpRequestMethod = typeof HttpRequestMethodSchema.infer;
