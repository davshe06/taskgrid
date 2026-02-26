import { Worker } from 'bullmq';
import IORedis from 'ioredis';
import { prisma } from '@/lib/prisma';

const connection = new IORedis(process.env.REDIS_URL ?? 'redis://localhost:6379', { maxRetriesPerRequest: null });

new Worker(
  'automations',
  async (job) => {
    const { ruleId, itemId } = job.data as { ruleId: string; itemId: string };
    await prisma.automationRun.create({ data: { ruleId, status: 'success', metadata: { itemId } } });
  },
  { connection }
);
