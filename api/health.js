export default async function handler(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  const isConfigured = Boolean(
    (process.env.SMTP_USER || process.env.GMAIL_USER) &&
    (process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD)
  );

  return res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    emailConfigured: isConfigured,
  });
}
