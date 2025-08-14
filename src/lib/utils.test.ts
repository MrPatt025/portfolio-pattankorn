import { cn } from './utils';

describe('cn', () => {
  it('ignores boolean values', () => {
    expect(cn('foo', true, 'bar', false)).toBe('foo bar');
  });

  it('keeps numeric values', () => {
    expect(cn('foo', 0, 1)).toBe('foo 0 1');
  });

  it('omits empty strings', () => {
    expect(cn('foo', '')).toBe('foo');
  });
});
