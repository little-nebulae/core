import { type } from "arktype";

export const HTTP_INFORMATIONAL_RESPONSE_STATUS_ENUM = {
  CONTINUE: {
    CODE: 100,
    TEXT: "Continue",
  },
  SWITCHING_PROTOCOLS: {
    CODE: 101,
    TEXT: "Switching Protocols",
  },
  EARLY_HINTS: {
    CODE: 103,
    TEXT: "Early Hints",
  },
} as const;

export const HttpInformationalResponseStatusCodeSchema = type.enumerated(
  ...Object.values(HTTP_INFORMATIONAL_RESPONSE_STATUS_ENUM).map(
    (STATUS) => STATUS.CODE,
  ),
);
export type HttpInformationalResponseStatusCode =
  typeof HttpInformationalResponseStatusCodeSchema.infer;

export const HttpInformationalResponseStatusTextSchema = type.enumerated(
  ...Object.values(HTTP_INFORMATIONAL_RESPONSE_STATUS_ENUM).map(
    (STATUS) => STATUS.TEXT,
  ),
);
export type HttpInformationalResponseStatusText =
  typeof HttpInformationalResponseStatusTextSchema.infer;

export const HttpInformationalResponseStatusSchema = type({
  status: HttpInformationalResponseStatusCodeSchema,
  statusText: HttpInformationalResponseStatusTextSchema,
});
export type HttpInformationalResponseStatus =
  typeof HttpInformationalResponseStatusSchema.infer;
