import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export default async function WorkspacesPage() {
  const workspaces = await prisma.workspace.findMany({ include: { boards: true } });

  return (
    <div className="mx-auto max-w-6xl p-6">
      <h1 className="mb-6 text-3xl font-semibold">Workspaces</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {workspaces.map((workspace) => (
          <div key={workspace.id} className="rounded-lg border border-slate-700 p-4">
            <h2 className="text-xl">{workspace.name}</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {workspace.boards.map((board) => (
                <li key={board.id}>
                  <Link href={`/workspaces/${workspace.id}/boards/${board.id}`}>{board.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
