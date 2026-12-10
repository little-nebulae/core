import { type } from "arktype";

import { HTTP_REQUEST_METHOD_ENUM } from "@/http/constants/request-methods";

export const HttpRequestMethodSchema = type.enumerated(
  ...Object.values(HTTP_REQUEST_METHOD_ENUM),
);
export type HttpRequestMethod = typeof HttpRequestMethodSchema.infer;
