const networkErrorMessage =
  'Could not connect to the service. Check your connection and try again.';
const unknownErrorMessage = 'Something went wrong. Please try again.';

export function getErrorMessage(err: unknown): string {
  if (err instanceof TypeError) return networkErrorMessage;
  if (err instanceof Error && err.message) return err.message;

  return unknownErrorMessage;
}
