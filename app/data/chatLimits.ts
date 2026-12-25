import { contactEmail } from "./profile";

// Shared by the chat box and the API route.
export const MAX_MESSAGE_LENGTH = 500;
export const MAX_ANSWER_LENGTH = 4000;
export const MAX_EXCHANGES = 4;
export const UNAVAILABLE_MESSAGE = `The assistant can't answer right now. Please try again in a few minutes, or email David at ${contactEmail}.`;
