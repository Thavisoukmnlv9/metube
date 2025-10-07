import { render } from '@react-email/render';
import ResetPasswordEmail from '../emails/ResetPasswordEmail';
import { transporter } from '../../../lib/mail';

interface SendResetPasswordEmailParams {
  to: string;
  username: string;
  resetLink: string;
}

export async function sendResetPasswordEmail({
  to,
  username,
  resetLink,
}: SendResetPasswordEmailParams) {
  const emailHtml = await render(<ResetPasswordEmail username={username} resetLink={resetLink} />, {
    pretty: true,
  });

  await transporter.sendMail({
    from: '"Metube" <metube@sabiaydev.com>',
    to,
    subject: 'Reset your password',
    html: emailHtml,
  });

}
