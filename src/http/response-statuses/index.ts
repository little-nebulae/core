import { type } from "arktype";

import { HTTP_ERROR_RESPONSE_STATUS_ENUM } from "@/http/response-statuses/error";
import { HTTP_INFORMATIONAL_RESPONSE_STATUS_ENUM } from "@/http/response-statuses/informational";
import { HTTP_REDIRECTION_RESPONSE_STATUS_ENUM } from "@/http/response-statuses/redirection";
import { HTTP_SUCCESSFUL_RESPONSE_STATUS_ENUM } from "@/http/response-statuses/successful";

export const HTTP_RESPONSE_STATUS_ENUM = {
  ...HTTP_INFORMATIONAL_RESPONSE_STATUS_ENUM,
  ...HTTP_SUCCESSFUL_RESPONSE_STATUS_ENUM,
  ...HTTP_REDIRECTION_RESPONSE_STATUS_ENUM,
  ...HTTP_ERROR_RESPONSE_STATUS_ENUM,
} as const;

export const HttpResponseStatusCodeSchema = type.enumerated(
  ...Object.values(HTTP_RESPONSE_STATUS_ENUM).map((STATUS) => STATUS.CODE),
);
export type HttpResponseStatusCode = typeof HttpResponseStatusCodeSchema.infer;

export const HttpResponseStatusTextSchema = type.enumerated(
  ...Object.values(HTTP_RESPONSE_STATUS_ENUM).map((STATUS) => STATUS.TEXT),
);
export type HttpResponseStatusText = typeof HttpResponseStatusTextSchema.infer;

export const HttpResponseStatusSchema = type({
  status: HttpResponseStatusCodeSchema,
  statusText: HttpResponseStatusTextSchema,
});
export type HttpResponseStatus = typeof HttpResponseStatusSchema.infer;
