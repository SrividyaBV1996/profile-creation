export const capitalizeFirstLetter = (message: unknown): string => {
  // Handle null, undefined, and falsy values
  if (message == null) return "";

  // If it's already a string, use as is
  if (typeof message === "string") {
    return message.charAt(0).toUpperCase() + message.slice(1);
  }

  // If it has a `message` field (e.g. Error object), use that
  if (typeof message === "object" && "message" in message) {
    const errMsg = (message as any).message;
    if (typeof errMsg === "string") {
      return errMsg.charAt(0).toUpperCase() + errMsg.slice(1);
    }
  }

  // Fallback: convert to string
  const str = String(message);
  return str.charAt(0).toUpperCase() + str.slice(1);
};