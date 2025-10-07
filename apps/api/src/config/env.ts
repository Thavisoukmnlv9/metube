const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  APP_PORT: Number(process.env.APP_PORT || 3000),
  API_PREFIX: process.env.API_PREFIX || '',
  RATE_LIMIT: Number(process.env.RATE_LIMIT || 10),
  RATE_LIMIT_TTL: Number(process.env.RATE_LIMIT_TTL || 60),
  DATABASE_URL: process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:55433/metube',
  BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,

  MAIL_SERVICE: process.env.MAIL_SERVICE,
  MAIL_USER: process.env.MAIL_USER || '',
  MAIL_PASS: process.env.MAIL_PASS || '',
  MAIL_FROM: process.env.MAIL_FROM || '',
  MAIL_HOST: process.env.MAIL_HOST || 'localhost',
  MAIL_PORT: Number(process.env.MAIL_PORT || 587),

  REDIS_URL: process.env.REDIS_URL,

  ENCRYPTION_SECRET: process.env.ENCRYPTION_SECRET,
};

export { env };
