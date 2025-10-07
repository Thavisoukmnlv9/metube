// components/ResetPasswordEmail.tsx
import {
  Body,
  Button,
  Container,
  Head,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components';

interface ResetPasswordEmailProps {
  username: string;
  resetLink: string;
}

export default function ResetPasswordEmail({ username, resetLink }: ResetPasswordEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Password reset requested</Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          <Text style={styles.heading}>Reset your password</Text>
          <Text style={styles.paragraph}>
            Hi {username}, we received a request to reset your password. Click the button below to
            set a new password.
          </Text>
          <Section style={styles.buttonContainer}>
            <Button href={resetLink} style={styles.button}>
              Reset Password
            </Button>
          </Section>
          <Text style={styles.paragraph}>
            If you didn’t request a password reset, no further action is required.
          </Text>
          <Text style={styles.footer}>
            Best regards,
            <br />
            The Metube Team
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const PRIMARY_COLOR = 'oklch(0.68 0.21 16.81)';

const styles = {
  body: {
    backgroundColor: '#f5f5f5',
    padding: '40px 0',
    fontFamily: 'Inter, sans-serif',
  },
  container: {
    maxWidth: '480px',
    margin: '0 auto',
    backgroundColor: '#ffffff',
    padding: '32px',
    borderRadius: '1.5rem',
    boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
  },
  heading: {
    fontSize: '20px',
    fontWeight: '600',
    marginBottom: '16px',
    color: '#111827',
  },
  paragraph: {
    fontSize: '16px',
    lineHeight: '1.5',
    color: '#374151',
    marginBottom: '20px',
  },
  buttonContainer: {
    textAlign: 'center' as const,
    marginTop: '24px',
    marginBottom: '32px',
  },
  button: {
    backgroundColor: PRIMARY_COLOR,
    color: '#ffffff',
    padding: '12px 24px',
    borderRadius: '1.5rem',
    fontWeight: '500',
    fontSize: '16px',
    textDecoration: 'none',
    display: 'inline-block',
  },
  footer: {
    fontSize: '14px',
    color: '#6b7280',
    borderTop: '1px solid #e5e7eb',
    paddingTop: '16px',
    marginTop: '24px',
  },
};
