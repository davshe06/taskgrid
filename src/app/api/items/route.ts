import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { hasPermission } from '@/lib/rbac';
import { updateCellSchema } from '@/lib/validation';

export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user?.email) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const parsed = updateCellSchema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 400 });

  const item = await prisma.item.findUnique({ where: { id: parsed.data.itemId }, include: { board: true } });
  if (!item) return Response.json({ error: 'Not found' }, { status: 404 });

  const member = await prisma.member.findFirst({
    where: { workspaceId: item.board.workspaceId, user: { email: session.user.email } }
  });

  if (!member || !hasPermission(member.role, 'item:write')) {
    return Response.json({ error: 'Forbidden' }, { status: 403 });
  }

  const value = await prisma.cellValue.upsert({
    where: { itemId_columnId: { itemId: parsed.data.itemId, columnId: parsed.data.columnId } },
    update: { value: parsed.data.value },
    create: parsed.data
  });

  return Response.json(value);
}
