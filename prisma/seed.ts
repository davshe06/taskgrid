import { PrismaClient, ColumnType, Role } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const demoUser = await prisma.user.upsert({
    where: { email: 'owner@taskgrid.dev' },
    update: {},
    create: { email: 'owner@taskgrid.dev', name: 'Owner User' }
  });

  const collaborator = await prisma.user.upsert({
    where: { email: 'member@taskgrid.dev' },
    update: {},
    create: { email: 'member@taskgrid.dev', name: 'Member User' }
  });

  const workspace = await prisma.workspace.create({
    data: {
      name: 'Product Ops',
      members: {
        createMany: {
          data: [
            { userId: demoUser.id, role: Role.OWNER },
            { userId: collaborator.id, role: Role.MEMBER }
          ]
        }
      }
    }
  });

  const board = await prisma.board.create({ data: { workspaceId: workspace.id, name: 'Launch Tracker' } });
  await prisma.board.create({ data: { workspaceId: workspace.id, name: 'Bug Queue' } });

  const [statusCol, dateCol, assigneeCol] = await Promise.all([
    prisma.column.create({ data: { boardId: board.id, name: 'Status', type: ColumnType.STATUS, sortOrder: 1 } }),
    prisma.column.create({ data: { boardId: board.id, name: 'Due Date', type: ColumnType.DATE, sortOrder: 2 } }),
    prisma.column.create({ data: { boardId: board.id, name: 'Owner', type: ColumnType.PERSON, sortOrder: 3 } })
  ]);

  const group = await prisma.group.create({ data: { boardId: board.id, name: 'Backlog', sortOrder: 1 } });
  const item = await prisma.item.create({ data: { boardId: board.id, groupId: group.id, title: 'Prepare launch checklist', sortOrder: 1 } });

  await prisma.cellValue.createMany({
    data: [
      { itemId: item.id, columnId: statusCol.id, value: 'Planned' },
      { itemId: item.id, columnId: dateCol.id, value: new Date().toISOString() },
      { itemId: item.id, columnId: assigneeCol.id, value: demoUser.id }
    ]
  });
}

main().finally(() => prisma.$disconnect());
