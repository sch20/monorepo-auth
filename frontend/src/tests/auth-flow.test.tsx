import { describe, it, expect } from 'vitest';

// keep this tiny so CI stays fast
function emailOk(s: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

describe('validators/emailOk', () => {
  it('accepts simple email', () => {
    expect(emailOk('a@b.com')).toBe(true);
  });

  it('rejects bad email', () => {
    expect(emailOk('nope')).toBe(false);
  });
});
