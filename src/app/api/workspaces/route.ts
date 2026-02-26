import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { createWorkspaceSchema } from '@/lib/validation';

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.email) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const parsed = createWorkspaceSchema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 400 });

  const workspace = await prisma.workspace.create({
    data: {
      name: parsed.data.name,
      members: {
        create: {
          role: 'OWNER',
          user: { connect: { email: session.user.email } }
        }
      }
    }
  });

  return Response.json(workspace);
}
