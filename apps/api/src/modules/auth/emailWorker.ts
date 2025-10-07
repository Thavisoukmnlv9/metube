import { Worker } from 'bullmq';
import { redis } from '../../config/redis';
import { sendResetPasswordEmail } from './services/sendResetPasswordEmail';

const emailWorker = new Worker(
  'email',
  async (job) => {
    if (job.name === 'send-reset-password') {
      const { to, username, resetLink } = job.data;
      await sendResetPasswordEmail({ to, username, resetLink });
    }
  },
  { connection: redis },
);

emailWorker.on('completed', (job) => {
  console.log(`✅ Job ${job.id} done`);
});

emailWorker.on('failed', (job, err) => {
  console.error(`❌ Job ${job?.id} failed`, err);
});
