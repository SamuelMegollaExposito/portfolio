import { LoaderCircle, Send } from 'lucide-react';
import { useState, type ComponentProps, type FormEvent } from 'react';
import { profile } from '../data/portfolio';
import { sendMessage } from '../lib/sendMessage';
import { usePreferences } from '../preferences/context';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const fieldStyles =
  'mt-1.5 block w-full rounded-md border border-muted/40 bg-bg px-3 py-2.5 text-base text-ink transition-colors focus:border-accent focus:outline-none';

function Field({ label, ...props }: { label: string } & ComponentProps<'input'>) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input required maxLength={120} className={fieldStyles} {...props} />
    </label>
  );
}

export function ContactForm({ accessKey }: { accessKey: string }) {
  const { ui } = usePreferences();
  const [status, setStatus] = useState<Status>('idle');
  const sending = status === 'sending';

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (name: string) => String(data.get(name) ?? '').trim();

    setStatus('sending');
    try {
      await sendMessage(accessKey, {
        name: read('name'),
        email: read('email'),
        subject: read('subject'),
        message: read('message'),
        honeypot: read('website'),
      });
      form.reset();
      setStatus('sent');
    } catch {
      // The fields keep their content so that nothing has to be written again.
      setStatus('failed');
    }
  };

  return (
    <form onSubmit={(event) => void submit(event)} aria-label={ui.form.title} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={ui.form.name} name="name" autoComplete="name" />
        <Field label={ui.form.email} name="email" type="email" autoComplete="email" />
      </div>
      <Field label={ui.form.subject} name="subject" />
      <label className="block text-sm font-medium">
        {ui.form.message}
        <textarea name="message" required rows={5} maxLength={4000} className={`${fieldStyles} resize-y`} />
      </label>
      {/* Invisible to people. Bots that fill it in are ignored. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button
        type="submit"
        aria-disabled={sending}
        className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent px-4 text-sm font-semibold text-on-accent transition hover:brightness-110 aria-disabled:opacity-70"
      >
        {sending ? (
          <LoaderCircle size={17} aria-hidden="true" className="motion-safe:animate-spin" />
        ) : (
          <Send size={17} aria-hidden="true" />
        )}
        {sending ? ui.form.sending : ui.form.send}
      </button>
      <p className="text-sm text-muted" role="status">
        {status === 'sent' && <span className="font-medium text-accent">{ui.form.sent}</span>}
        {status === 'failed' && (
          <span className="text-ink">
            {ui.form.failed}{' '}
            <a href={`mailto:${profile.email}`} className="font-medium text-accent underline underline-offset-4">
              {profile.email}
            </a>
          </span>
        )}
        {(status === 'idle' || sending) && ui.form.privacy}
      </p>
    </form>
  );
}
