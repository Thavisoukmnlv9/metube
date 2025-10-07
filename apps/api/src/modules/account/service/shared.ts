export function formatError(error: unknown, fallbackCode: string): Error {
  if (error instanceof Error && error.message.startsWith('{')) {
    return error;
  }
  return new Error(
    JSON.stringify({
      code: fallbackCode,
      message: 'An unexpected error occurred',
    }),
  );
}
