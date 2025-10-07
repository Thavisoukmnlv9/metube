import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  out: './drizzle',
  schema: ['./src/modules/**/*.entity.ts', './src/modules/**/entities/*.entity.ts'], // This is fine
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});

console.log("process.env.DATABASE_URL", process.env.DATABASE_URL)