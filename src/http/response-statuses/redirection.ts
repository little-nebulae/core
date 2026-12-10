import { type } from "arktype";

export const HTTP_REDIRECTION_RESPONSE_STATUS_ENUM = {
  MULTIPLE_CHOICES: {
    CODE: 300,
    TEXT: "Multiple Choices",
  },
  MOVED_PERMANENTLY: {
    CODE: 301,
    TEXT: "Moved Permanently",
  },
  FOUND: {
    CODE: 302,
    TEXT: "Found",
  },
  SEE_OTHER: {
    CODE: 303,
    TEXT: "See Other",
  },
  NOT_MODIFIED: {
    CODE: 304,
    TEXT: "Not Modified",
  },
  TEMPORARY_REDIRECT: {
    CODE: 307,
    TEXT: "Temporary Redirect",
  },
  PERMANENT_REDIRECT: {
    CODE: 308,
    TEXT: "Permanent Redirect",
  },
} as const;

export const HttpRedirectionResponseStatusCodeSchema = type.enumerated(
  ...Object.values(HTTP_REDIRECTION_RESPONSE_STATUS_ENUM).map(
    (STATUS) => STATUS.CODE,
  ),
);
export type HttpRedirectionResponseStatusCode =
  typeof HttpRedirectionResponseStatusCodeSchema.infer;

export const HttpRedirectionResponseStatusTextSchema = type.enumerated(
  ...Object.values(HTTP_REDIRECTION_RESPONSE_STATUS_ENUM).map(
    (STATUS) => STATUS.TEXT,
  ),
);
export type HttpRedirectionResponseStatusText =
  typeof HttpRedirectionResponseStatusTextSchema.infer;

export const HttpRedirectionResponseStatusSchema = type({
  status: HttpRedirectionResponseStatusCodeSchema,
  statusText: HttpRedirectionResponseStatusTextSchema,
});
export type HttpRedirectionResponseStatus =
  typeof HttpRedirectionResponseStatusSchema.infer;
