/**
 * Converts all spaces in a string to underscores.
 * @param input The string to convert.
 * @returns The converted string.
 */
export function spaceToUnderscore(input: string): string {
  return input.replace(/ /g, '_');
}

export function underscoreToSpace(input: string): string {
  return input.replace(/_/g, ' ');
}
