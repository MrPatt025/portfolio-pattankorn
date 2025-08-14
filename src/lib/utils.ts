// Utility function for conditional classNames
export function cn(...inputs: unknown[]): string {
  return inputs
    .filter((input): input is string | number =>
      typeof input === 'string' || typeof input === 'number'
    )
    .filter((input) => input !== '')
    .join(' ');
}
