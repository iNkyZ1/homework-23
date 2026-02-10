import type { SerializedError } from "@reduxjs/toolkit";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

type RtkQueryError = FetchBaseQueryError | SerializedError | undefined;

export function getApiErrorMessage(error: RtkQueryError): string | null {
  if (!error) return null;

  if ("status" in error) {
    const data = error.data as unknown;

    if (typeof data === "string") return data;

    if (data && typeof data === "object" && "message" in data) {
      const msg = (data as { message?: unknown }).message;
      if (typeof msg === "string") return msg;
    }

    return `HTTP ${error.status}`;
  }

  return error.message ?? "Unknown error";
}
