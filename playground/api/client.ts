import type { Api } from "@playground/api";

import { API_URL } from "@playground/shared/constants";
import { hc } from "hono/client";

export const apiClient = hc<Api>(API_URL.href);
