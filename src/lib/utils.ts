// Utility function for conditional classNames
export function cn(...inputs: unknown[]): string {
  return inputs
    .filter((input): input is string | number | boolean =>
      typeof input === 'string' || typeof input === 'number' || typeof input === 'boolean'
    )
    .filter(Boolean)
    .join(' ');
}
