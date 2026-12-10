import { type } from "arktype";

export const HTTP_APPLICATION_MEDIA_TYPE_ENUM = {
  BINARY: "application/octet-stream",
  JSON: "application/json",
  PDF: "application/pdf",
} as const;
export const HttpApplicationMediaTypeSchema = type.enumerated(
  ...Object.values(HTTP_APPLICATION_MEDIA_TYPE_ENUM),
);
export type HttpApplicationMediaType =
  typeof HttpApplicationMediaTypeSchema.infer;

export const HTTP_TEXT_MEDIA_TYPE_ENUM = {
  CSS: "text/css",
  CSV: "text/csv",
  HTML: "text/html",
  JAVASCRIPT: "text/javascript",
  MARKDOWN: "text/markdown",
  PLAIN: "text/plain",
} as const;
export const HttpTextMediaTypeSchema = type.enumerated(
  ...Object.values(HTTP_TEXT_MEDIA_TYPE_ENUM),
);
export type HttpTextMediaType = typeof HttpTextMediaTypeSchema.infer;

export const HTTP_MEDIA_TYPE_ENUM = {
  ...HTTP_APPLICATION_MEDIA_TYPE_ENUM,
  ...HTTP_TEXT_MEDIA_TYPE_ENUM,
};
export const HttpMediaTypeSchema = type.enumerated(
  ...Object.values(HTTP_MEDIA_TYPE_ENUM),
);
export type HttpMediaType = typeof HttpMediaTypeSchema.infer;
