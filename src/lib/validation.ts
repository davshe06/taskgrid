import { z } from 'zod';

export const createWorkspaceSchema = z.object({ name: z.string().min(2).max(80) });
export const createBoardSchema = z.object({ workspaceId: z.string().cuid(), name: z.string().min(2).max(80) });
export const updateCellSchema = z.object({ itemId: z.string().cuid(), columnId: z.string().cuid(), value: z.any() });
