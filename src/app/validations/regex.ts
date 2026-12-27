export const REGEX_PATTERNS = {
  // Starts with a letter, 3–20 chars (letters, numbers, _, ., -)
  username: /^[a-zA-Z][a-zA-Z0-9._-]{2,19}$/,

  // Standard email format (e.g., user@domain.com)
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,

  // Starts with 1 capital letter (A-Z) + exactly 3 digits (e.g., E101)
  employeeId: /^[A-Z]\d{3}$/,
} as const;

