import { type } from "arktype";

export const SuccessSchema = type("<tData>", {
  success: "true",
  data: "tData",
});
