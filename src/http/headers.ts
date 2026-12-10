import { type } from "arktype";

export const HTTP_HEADER_ENUM = {
  AUTHORIZATION: "authorization",
  CACHE_CONTROL: "cache-control",
  CONNECTION: "connection",
  CONTENT_ENCODING: "content-encoding",
  CONTENT_SECURITY_POLICY: "content-security-policy",
  CONTENT_TYPE: "content-type",
  COOKIE: "cookie",
  CROSS_ORIGIN_RESOURCE_POLICY: "cross-origin-resource-policy",
  DATE: "date",
  ETAG: "etag",
  EXPIRES: "expires",
  FORWARDED: "forwarded",
  HOST: "host",
  KEEP_ALIVE: "keep-alive",
  LAST_MODIFIED: "last-modified",
  LOCATION: "location",
  ORIGIN: "origin",
  REFERER: "referer",
  REFERRER_POLICY: "referrer-policy",
  RETRY_AFTER: "retry-after",
  SET_COOKIE: "set-cookie",
  TRANSFER_ENCODING: "transfer-encoding",
  UPGRADE: "upgrade",
  USER_AGENT: "user-agent",
} as const;

export const HttpHeaderSchema = type.enumerated(
  ...Object.values(HTTP_HEADER_ENUM),
);

export type HttpHeader = typeof HttpHeaderSchema.infer;
