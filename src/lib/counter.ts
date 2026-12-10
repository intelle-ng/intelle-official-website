const NUMBER_PATTERN = /\d+/g;

/** Whether a figure such as "36 + FCT" contains a number that can count up. */
export function hasCounter(value: string): boolean {
  return /\d/.test(value);
}

/**
 * The figure partway through counting up: every whole number in it is scaled
 * by `progress` (0 to 1), and the text around the numbers is kept as is.
 * "90/60/30" at 0.5 becomes "45/30/15".
 */
export function counterText(value: string, progress: number): string {
  const clamped = Math.min(1, Math.max(0, progress));
  return value.replace(NUMBER_PATTERN, (digits) =>
    String(Math.round(Number(digits) * clamped)),
  );
}
