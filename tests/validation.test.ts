import { describe, expect, it } from 'vitest';
import { createBoardSchema } from '@/lib/validation';

describe('validation schemas', () => {
  it('rejects invalid board payloads', () => {
    const result = createBoardSchema.safeParse({ workspaceId: 'abc', name: '' });
    expect(result.success).toBe(false);
  });
});
