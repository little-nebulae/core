import { type } from "arktype";

export const HTTP_SUCCESSFUL_RESPONSE_STATUS_ENUM = {
  OK: {
    CODE: 200,
    TEXT: "OK",
  },
  CREATED: {
    CODE: 201,
    TEXT: "Created",
  },
  ACCEPTED: {
    CODE: 202,
    TEXT: "Accepted",
  },
  NON_AUTHORITATIVE_INFORMATION: {
    CODE: 203,
    TEXT: "Non-Authoritative Information",
  },
  NO_CONTENT: {
    CODE: 204,
    TEXT: "No Content",
  },
  RESET_CONTENT: {
    CODE: 205,
    TEXT: "Reset Content",
  },
  PARTIAL_CONTENT: {
    CODE: 206,
    TEXT: "Partial Content",
  },
  MULTI_STATUS: {
    CODE: 207,
    TEXT: "Multi-Status",
  },
  ALREADY_REPORTED: {
    CODE: 208,
    TEXT: "Already Reported",
  },
  IM_USED: {
    CODE: 226,
    TEXT: "IM Used",
  },
} as const;

export const HttpSuccessfulResponseStatusCodeSchema = type.enumerated(
  ...Object.values(HTTP_SUCCESSFUL_RESPONSE_STATUS_ENUM).map(
    (STATUS) => STATUS.CODE,
  ),
);
export type HttpSuccessfulResponseStatusCode =
  typeof HttpSuccessfulResponseStatusCodeSchema.infer;

export const HttpSuccessfulResponseStatusTextSchema = type.enumerated(
  ...Object.values(HTTP_SUCCESSFUL_RESPONSE_STATUS_ENUM).map(
    (STATUS) => STATUS.TEXT,
  ),
);
export type HttpSuccessfulResponseStatusText =
  typeof HttpSuccessfulResponseStatusTextSchema.infer;

export const HttpSuccessfulResponseStatusSchema = type({
  status: HttpSuccessfulResponseStatusCodeSchema,
  statusText: HttpSuccessfulResponseStatusTextSchema,
});
export type HttpSuccessfulResponseStatus =
  typeof HttpSuccessfulResponseStatusSchema.infer;
