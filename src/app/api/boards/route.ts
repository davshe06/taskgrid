import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { hasPermission } from '@/lib/rbac';
import { createBoardSchema } from '@/lib/validation';

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.email) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const parsed = createBoardSchema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 400 });

  const member = await prisma.member.findFirst({
    where: { workspaceId: parsed.data.workspaceId, user: { email: session.user.email } }
  });

  if (!member || !hasPermission(member.role, 'board:write')) {
    return Response.json({ error: 'Forbidden' }, { status: 403 });
  }

  const board = await prisma.board.create({
    data: {
      name: parsed.data.name,
      workspaceId: parsed.data.workspaceId,
      views: { createMany: { data: [{ type: 'table' }, { type: 'kanban' }] } }
    }
  });

  return Response.json(board);
}
