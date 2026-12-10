import { type } from "arktype";

import { HTTP_CLIENT_ERROR_RESPONSE_STATUS_ENUM } from "@/http/response-statuses/error/client";
import { HTTP_SERVER_ERROR_RESPONSE_STATUS_ENUM } from "@/http/response-statuses/error/server";

export const HTTP_ERROR_RESPONSE_STATUS_ENUM = {
  ...HTTP_CLIENT_ERROR_RESPONSE_STATUS_ENUM,
  ...HTTP_SERVER_ERROR_RESPONSE_STATUS_ENUM,
} as const;

export const HttpErrorResponseStatusCodeSchema = type.enumerated(
  ...Object.values(HTTP_ERROR_RESPONSE_STATUS_ENUM).map(
    (STATUS) => STATUS.CODE,
  ),
);
export type HttpErrorResponseStatusCode =
  typeof HttpErrorResponseStatusCodeSchema.infer;

export const HttpErrorResponseStatusTextSchema = type.enumerated(
  ...Object.values(HTTP_ERROR_RESPONSE_STATUS_ENUM).map(
    (STATUS) => STATUS.TEXT,
  ),
);
export type HttpErrorResponseStatusText =
  typeof HttpErrorResponseStatusTextSchema.infer;

export const HttpErrorResponseStatusSchema = type({
  status: HttpErrorResponseStatusCodeSchema,
  statusText: HttpErrorResponseStatusTextSchema,
});
export type HttpErrorResponseStatus =
  typeof HttpErrorResponseStatusSchema.infer;
