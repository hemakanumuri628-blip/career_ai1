export function clsx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export function cn(...parts: Array<string | false | null | undefined>): string {
  return clsx(...parts);
}

/** Tailwind-friendly conditional class helper. */
export function twIf(condition: boolean, cls: string): string {
  return condition ? cls : '';
}
