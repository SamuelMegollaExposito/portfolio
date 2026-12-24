import { profile } from '../data/portfolio';

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

/**
 * Sends a message through FormSubmit, which forwards it by email.
 * Replying to that email answers the visitor. Throws when the message was not accepted.
 */
export async function sendMessage({ name, email, subject, message, honeypot }: ContactMessage): Promise<void> {
  const response = await fetch(profile.contactFormUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name,
      email,
      message,
      _subject: `[Portfolio] ${subject}`,
      _template: 'box',
      _honey: honeypot,
    }),
    signal: AbortSignal.timeout(20_000),
  });
  // FormSubmit reports some errors with a 200 status and `success: "false"`.
  const result = (await response.json()) as { success?: string | boolean };
  if (!response.ok || String(result.success) !== 'true') throw new Error('The message was not accepted');
}
