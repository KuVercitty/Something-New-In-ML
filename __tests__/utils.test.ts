import { describe, expect, it } from 'vitest';
import { cn } from '@/utils/cn';

describe('cn', () => {
  it('merges class names', () => {
    expect(cn('text-white', 'bg-black')).toBe('text-white bg-black');
  });
});
