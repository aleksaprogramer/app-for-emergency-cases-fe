import { ClientResponseError } from "pocketbase";

interface PocketBaseFieldError {
  code: string;
  message: string;
}

export function getPocketBaseErrorMessage(error: unknown): string {
  if (error instanceof ClientResponseError) {
    const fieldErrors = error.response?.data as Record<string, PocketBaseFieldError> | undefined;
    const firstFieldError = fieldErrors ? Object.values(fieldErrors)[0] : undefined;

    if (firstFieldError?.message) {
      return firstFieldError.message;
    }

    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Unexpected error.";
}
