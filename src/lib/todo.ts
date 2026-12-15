/** A field value is a placeholder if it starts with TODO. */
export const isTodo = (value: string | undefined | null): boolean =>
  typeof value === 'string' && /^TODO\b/.test(value.trim());

/** "TODO: verify email" -> "verify email"; bare "TODO" -> "". */
export const todoNote = (value: string) => value.trim().replace(/^TODO\b:?\s*/, '');
