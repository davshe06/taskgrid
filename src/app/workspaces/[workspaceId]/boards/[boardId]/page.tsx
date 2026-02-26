import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';

export default async function BoardPage({ params }: { params: Promise<{ workspaceId: string; boardId: string }> }) {
  const { workspaceId, boardId } = await params;
  const board = await prisma.board.findFirst({
    where: { id: boardId, workspaceId },
    include: {
      groups: { include: { items: { include: { cellValues: true } }, }, orderBy: { sortOrder: 'asc' } },
      columns: { orderBy: { sortOrder: 'asc' } }
    }
  });

  if (!board) return notFound();

  return (
    <main className="grid min-h-screen grid-cols-[260px_1fr]">
      <aside className="border-r border-slate-800 p-4">
        <h2 className="text-lg font-semibold">Boards</h2>
        <p className="mt-2 text-sm text-slate-300">{board.name}</p>
      </aside>
      <section className="p-4">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">{board.name}</h1>
          <div className="rounded bg-slate-800 px-2 py-1 text-xs">Table | Kanban</div>
        </div>
        <div className="overflow-x-auto rounded border border-slate-800">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-900">
              <tr>
                <th className="border-b border-slate-800 p-2 text-left">Item</th>
                {board.columns.map((column) => (
                  <th key={column.id} className="border-b border-slate-800 p-2 text-left">{column.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {board.groups.flatMap((group) => group.items.map((item) => (
                <tr key={item.id} className="border-b border-slate-900">
                  <td className="p-2">{group.name} / {item.title}</td>
                  {board.columns.map((column) => {
                    const cell = item.cellValues.find((v) => v.columnId === column.id);
                    return <td key={column.id} className="p-2">{JSON.stringify(cell?.value ?? '')}</td>;
                  })}
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
