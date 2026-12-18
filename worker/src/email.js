// Transactional email through Brevo (https://developers.brevo.com/). The sender address must be verified in Brevo.
export async function sendMail(env, { to, bcc, subject, html, text, attachments = [] }) {
  if (!env.BREVO_API_KEY) throw new Error('BREVO_API_KEY not set');
  const r = await fetch(`${env.BREVO_BASE || 'https://api.brevo.com'}/v3/smtp/email`, {
    method: 'POST',
    headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      sender: { name: env.MAIL_FROM_NAME || 'Dejte si masáž', email: env.MAIL_FROM },
      to: [{ email: to }],
      ...(bcc ? { bcc: [{ email: bcc }] } : {}),
      replyTo: { email: env.MAIL_FROM },
      subject, htmlContent: html, textContent: text,
      ...(attachments.length ? { attachment: attachments.map((a) => ({ name: a.name, content: a.base64 })) } : {}),
    }),
  });
  if (!r.ok) throw new Error(`brevo ${r.status} ${(await r.text()).slice(0, 200)}`);
}
