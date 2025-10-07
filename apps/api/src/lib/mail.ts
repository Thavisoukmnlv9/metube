import { createTransport } from 'nodemailer';
import { env } from '../config/env'; // Import environment variables

export const transporter = createTransport({
  host: env.MAIL_HOST,
  port: Number(env.MAIL_PORT),
  service: env.MAIL_SERVICE,
  auth: {
    user: env.MAIL_USER,
    pass: env.MAIL_PASS,
  },
});
