export type ErrorCode =
  | "VALIDATION_ERROR"
  | "FILE_UPLOAD_ERROR"
  | "INVALID_ID"
  | "INVALID_JSON"
  | "NOT_FOUND"
  | "INTERNAL_ERROR"
  | "INVALID_CREDENTIALS"
  | "NOT_AUTHENTICATED"
  | "INVALID_OR_EXPIRED_TOKEN"
  | "FORBIDDEN"
  | "CLIENT_NOT_FOUND"
  | "DUPLICATE_DOCUMENT"
  | "CLIENT_HAS_STAYS"
  | "ROOM_NOT_FOUND"
  | "ROOM_NUMBER_EXISTS"
  | "ROOM_HAS_HISTORY"
  | "ROOM_MAINTENANCE"
  | "STAY_NOT_FOUND"
  | "INVALID_DATES"
  | "INVALID_STATUS_TRANSITION"
  | "STAY_IMMUTABLE"
  | "CLIENT_BLACKLISTED";

export function errorCodeToTranslationKey(code: string): string {
  const map: Record<ErrorCode, string> = {
    VALIDATION_ERROR: "errors.requestFailed",
    FILE_UPLOAD_ERROR: "errors.uploadFailed",
    INVALID_ID: "errors.notFound",
    INVALID_JSON: "errors.requestFailed",
    NOT_FOUND: "errors.notFound",
    INTERNAL_ERROR: "errors.requestFailed",
    INVALID_CREDENTIALS: "errors.invalidCredentials",
    NOT_AUTHENTICATED: "errors.notAuthenticated",
    INVALID_OR_EXPIRED_TOKEN: "errors.invalidOrExpiredToken",
    FORBIDDEN: "errors.forbidden",
    CLIENT_NOT_FOUND: "errors.clientNotFound",
    DUPLICATE_DOCUMENT: "errors.duplicateDocument",
    CLIENT_HAS_STAYS: "errors.clientNotFound",
    CLIENT_BLACKLISTED: "errors.clientBlacklisted",
    ROOM_NOT_FOUND: "errors.notFound",
    ROOM_NUMBER_EXISTS: "errors.roomNumberExists",
    ROOM_HAS_HISTORY: "errors.roomHasHistory",
    ROOM_MAINTENANCE: "errors.roomHasHistory",
    STAY_NOT_FOUND: "errors.notFound",
    INVALID_DATES: "errors.invalidDates",
    INVALID_STATUS_TRANSITION: "errors.requestFailed",
    STAY_IMMUTABLE: "errors.requestFailed",
  };
  return map[code as ErrorCode] ?? "errors.requestFailed";
}

export function getErrorMessage(error: unknown, t: (key: string) => string): string {
  if (error instanceof Error && "code" in error) {
    const apiError = error as { code?: string; message?: string };
    if (apiError.code) {
      return t(errorCodeToTranslationKey(apiError.code));
    }
  }
  if (error instanceof Error) {
    return error.message;
  }
  return t("errors.requestFailed");
}