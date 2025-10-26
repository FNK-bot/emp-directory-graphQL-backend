export const handleError = (error: unknown, message: string) => {
  console.error(message, error);
  throw new Error(message);
};