import axios from 'axios';

export function getErrorMessage(
  error: unknown,
  fallback = 'An unexpected error occurred'
): string {
  if (axios.isAxiosError<{ message?: unknown }>(error)) {
    const responseMessage = error.response?.data?.message;
    if (typeof responseMessage === 'string') return responseMessage;
    if (error.message) return error.message;
  } else if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}
