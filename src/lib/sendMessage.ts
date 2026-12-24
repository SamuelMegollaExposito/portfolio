export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

/**
 * Sends a message through Web3Forms, which forwards it by email.
 * Replying to that email answers the visitor. Throws when the message was not accepted.
 */
export async function sendMessage(accessKey: string, message: ContactMessage): Promise<void> {
  const { name, email, subject, message: text, honeypot } = message;
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      from_name: 'Portfolio',
      subject: `[Portfolio] ${subject}`,
      name,
      email,
      message: text,
      ...(honeypot && { botcheck: true }),
    }),
    signal: AbortSignal.timeout(20_000),
  });
  const result = (await response.json()) as { success?: boolean };
  if (!response.ok || !result.success) throw new Error('The message was not accepted');
}
