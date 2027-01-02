import nodemailer from 'nodemailer';

interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (payload: Record<string, unknown>) => void;
  setHeader: (name: string, value: string) => void;
  end: () => void;
}

interface EmailPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  lang?: unknown;
  honey?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseBody(body: unknown): EmailPayload {
  if (!body) return {};
  if (typeof body === 'string') {
    try {
      const parsed: unknown = JSON.parse(body);
      return typeof parsed === 'object' && parsed !== null ? (parsed as EmailPayload) : {};
    } catch {
      return {};
    }
  }
  return typeof body === 'object' ? (body as EmailPayload) : {};
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  const payload = parseBody(req.body);

  // Silent honeypot trap for spam bots
  if (typeof payload.honey === 'string' && payload.honey.trim().length > 0) {
    res.status(200).json({ ok: true });
    return;
  }

  const rawName = typeof payload.name === 'string' ? payload.name : '';
  const rawEmail = typeof payload.email === 'string' ? payload.email : '';
  const rawMessage = typeof payload.message === 'string' ? payload.message : '';
  const lang = payload.lang === 'ru' ? 'ru' : 'en';

  const safeName = stripHeaderBreaks(rawName);
  const email = stripHeaderBreaks(rawEmail);
  const message = rawMessage.trim();

  if (
    safeName.length < 1 ||
    safeName.length > 120 ||
    email.length < 3 ||
    email.length > 200 ||
    !EMAIL_RE.test(email) ||
    message.length < 1 ||
    message.length > 5000
  ) {
    res.status(400).json({ ok: false, error: 'Invalid input' });
    return;
  }

  const user = (process.env.GMAIL_USER || 'vmemememev@gmail.com').trim();
  const pass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');

  if (!pass) {
    res.status(500).json({ ok: false, error: 'Mail service not configured' });
    return;
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  const replyDisplay = safeName.replace(/"/g, '');
  const langLabel = lang === 'ru' ? 'RU' : 'EN';
  const textBody = [
    `Name: ${safeName}`,
    `Email: ${email}`,
    `Language: ${langLabel}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111; line-height: 1.5; max-width: 560px;">
      <h2 style="margin: 0 0 12px; color: #000080;">New inquiry from melanchonie.art</h2>
      <table style="border-collapse: collapse; width: 100%; margin-bottom: 16px;">
        <tr>
          <td style="padding: 6px 10px; background: #f3f4f6; font-weight: 600; width: 100px; border: 1px solid #e5e7eb;">Name</td>
          <td style="padding: 6px 10px; border: 1px solid #e5e7eb;">${escapeHtml(safeName)}</td>
        </tr>
        <tr>
          <td style="padding: 6px 10px; background: #f3f4f6; font-weight: 600; border: 1px solid #e5e7eb;">Email</td>
          <td style="padding: 6px 10px; border: 1px solid #e5e7eb;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td>
        </tr>
        <tr>
          <td style="padding: 6px 10px; background: #f3f4f6; font-weight: 600; border: 1px solid #e5e7eb;">Language</td>
          <td style="padding: 6px 10px; border: 1px solid #e5e7eb;">${langLabel}</td>
        </tr>
      </table>
      <div style="padding: 12px 14px; background: #fafafa; border: 1px solid #e5e7eb; white-space: pre-wrap;">${escapeHtml(message)}</div>
    </div>
  `.trim();

  try {
    await transporter.sendMail({
      from: `"melanchonie.art" <${user}>`,
      to: user,
      replyTo: `"${replyDisplay}" <${email}>`,
      subject: `Portfolio inquiry from ${safeName}`,
      text: textBody,
      html: htmlBody,
    });
    res.status(200).json({ ok: true });
  } catch (err) {
    const errName = err instanceof Error ? err.name : 'UnknownError';
    console.error('send-email failed:', errName);
    res.status(502).json({ ok: false, error: 'Failed to send email' });
  }
}
