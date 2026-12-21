import { db } from '../prisma/db.js';

interface ContactInput {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

async function sendNotificationEmail(payload: ContactInput): Promise<void> {
  const apiKey = process.env['RESEND_API_KEY'];
  const notifyTo = process.env['CONTACT_NOTIFY_EMAIL'];
  const fromEmail =
    process.env['RESEND_FROM_EMAIL'] || 'Portfolio <onboarding@resend.dev>';

  if (!apiKey || !notifyTo) {
    return;
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [notifyTo],
        reply_to: payload.email,
        subject: payload.subject
          ? `[Portfolio] ${payload.subject}`
          : `[Portfolio] Message from ${payload.name}`,
        text: `From: ${payload.name} <${payload.email}>\n\n${payload.message}`,
      }),
    });

    if (!response.ok) {
      console.error('Contact email notification failed with status:', response.status);
    }
  } catch (error) {
    console.error('Contact email notification error:', error);
  }
}

export const createContactMessage = async (data: ContactInput) => {
  const created = await db.orm.public.ContactMessage.create(data);
  void sendNotificationEmail(data);
  return created;
};
