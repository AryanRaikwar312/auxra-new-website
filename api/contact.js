import nodemailer from 'nodemailer';
import { z } from 'zod';

// ==============================================================================
// RATE LIMITING (In-Memory sliding window per serverless instance)
// ==============================================================================
const ipRequests = new Map();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = ipRequests.get(ip) || [];
  const recent = timestamps.filter(t => now - t < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    ipRequests.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipRequests.set(ip, recent);

  // Periodically clean stale entries to prevent memory leaks
  if (ipRequests.size > 1000) {
    for (const [key, times] of ipRequests.entries()) {
      if (times.every(t => now - t >= RATE_LIMIT_WINDOW_MS)) {
        ipRequests.delete(key);
      }
    }
  }

  return false;
}

// ==============================================================================
// SANITIZATION HELPERS
// ==============================================================================
// HTML entity escaper to prevent XSS / HTML injection in email clients
function escapeHTML(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Single-line sanitizer to prevent Email Header Injection (CRLF injection)
function sanitizeHeader(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/[\r\n\t]/g, ' ').trim();
}

// ==============================================================================
// ZOD VALIDATION SCHEMA
// ==============================================================================
const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100, 'Name must not exceed 100 characters'),
  businessName: z.string().trim().min(2, 'Business name must be at least 2 characters').max(100, 'Business name must not exceed 100 characters'),
  email: z.string().trim().email('Invalid email address format').max(255, 'Email must not exceed 255 characters'),
  phone: z.string().trim().min(8, 'Phone number must be at least 8 characters').max(30, 'Phone number must not exceed 30 characters').regex(/^[\d\s+\-().]{8,30}$/, 'Invalid phone number format'),
  service: z.string().trim().min(1, 'Please select a service').max(150, 'Service selection is too long'),
  message: z.string().trim().max(3000, 'Message must not exceed 3000 characters').optional().default(''),
  // Honeypot field for bot filtering
  website: z.string().optional(),
});

// ==============================================================================
// EMAIL TRANSPORTER
// ==============================================================================
function getTransporter() {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const user = process.env.SMTP_USER || process.env.GMAIL_USER;
  const pass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    tls: {
      rejectUnauthorized: true,
      minVersion: 'TLSv1.2',
    },
  });
}

// ==============================================================================
// EMAIL TEMPLATES
// ==============================================================================
const generateEmailHTML = (data) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #111; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: #09090B; color: #F8F4E8; padding: 30px; border-radius: 8px 8px 0 0; border-bottom: 4px solid #D2E823;">
    <h1 style="margin: 0; font-size: 24px; font-weight: 900; letter-spacing: -0.02em;">NEW PROJECT INQUIRY</h1>
    <p style="margin: 8px 0 0; font-size: 14px; color: #D2E823; font-weight: 600;">AUXRA — New Project Inquiry</p>
  </div>

  <div style="background: #F8F4E8; padding: 30px; border: 2px solid #09090B; border-top: none; border-radius: 0 0 8px 8px;">
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #D9D5CA; font-weight: 600; width: 180px; color: #09090B;">Name</td>
        <td style="padding: 12px 0; border-bottom: 1px solid #D9D5CA; color: #171717;">${escapeHTML(data.name)}</td>
      </tr>
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #D9D5CA; font-weight: 600; color: #09090B;">Business</td>
        <td style="padding: 12px 0; border-bottom: 1px solid #D9D5CA; color: #171717;">${escapeHTML(data.businessName)}</td>
      </tr>
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #D9D5CA; font-weight: 600; color: #09090B;">Email</td>
        <td style="padding: 12px 0; border-bottom: 1px solid #D9D5CA; color: #171717;">${escapeHTML(data.email)}</td>
      </tr>
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #D9D5CA; font-weight: 600; color: #09090B;">Phone/WhatsApp</td>
        <td style="padding: 12px 0; border-bottom: 1px solid #D9D5CA; color: #171717;">${escapeHTML(data.phone)}</td>
      </tr>
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #D9D5CA; font-weight: 600; color: #09090B;">Service</td>
        <td style="padding: 12px 0; border-bottom: 1px solid #D9D5CA; color: #171717;">${escapeHTML(data.service)}</td>
      </tr>
    </table>

    <div style="margin-top: 24px;">
      <h3 style="margin: 0 0 12px; font-size: 16px; font-weight: 900; color: #09090B;">Message</h3>
      <div style="background: #FFFFFF; border: 2px solid #09090B; padding: 20px; border-radius: 8px; white-space: pre-wrap; font-family: inherit; line-height: 1.7; color: #111;">
${escapeHTML(data.message)}
      </div>
    </div>

    <div style="margin-top: 24px; padding-top: 20px; border-top: 2px solid #D9D5CA; font-size: 12px; color: #666;">
      <p style="margin: 0;">Submitted securely from www.auxra.space</p>
      <p style="margin: 8px 0 0;">${new Date().toISOString()}</p>
    </div>
  </div>
</body>
</html>
`;

const generateAutoReplyHTML = (name) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #111; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: #09090B; color: #F8F4E8; padding: 30px; border-radius: 8px 8px 0 0; border-bottom: 4px solid #D2E823;">
    <h1 style="margin: 0; font-size: 24px; font-weight: 900; letter-spacing: -0.02em;">Thank You for Reaching Out</h1>
  </div>

  <div style="background: #F8F4E8; padding: 30px; border: 2px solid #09090B; border-top: none; border-radius: 0 0 8px 8px;">
    <p style="font-size: 18px; font-weight: 500; color: #111; margin-bottom: 16px;">Hi ${escapeHTML(name)},</p>

    <p style="color: #333; margin-bottom: 16px;">Thank you for reaching out to <strong>auxra</strong>. We have received your inquiry and our team will review your business requirements shortly.</p>

    <p style="color: #333; margin-bottom: 16px;">We typically respond within 24 hours on business days. If you have additional details to provide, feel free to reply directly to this email.</p>

    <div style="background: #D2E823; border: 2px solid #09090B; padding: 20px; border-radius: 8px; margin: 24px 0; text-align: center;">
      <p style="margin: 0 0 8px; font-weight: 900; font-size: 14px; color: #09090B;">DIGITAL GROWTH. INTELLIGENT AUTOMATION.</p>
      <p style="margin: 0; font-size: 14px; color: #333;">auxra — Digital Agency</p>
    </div>

    <div style="margin-top: 24px; padding-top: 20px; border-top: 2px solid #D9D5CA; font-size: 12px; color: #666; text-align: center;">
      <p style="margin: 0;">© ${new Date().getFullYear()} auxra. All rights reserved.</p>
    </div>
  </div>
</body>
</html>
`;

// ==============================================================================
// VERCEL SERVERLESS HANDLER
// ==============================================================================
export default async function handler(req, res) {
  // CORS & Security Headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  // Rate Limiting check by client IP
  const clientIP = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || 'unknown';
  if (isRateLimited(clientIP)) {
    return res.status(429).json({
      success: false,
      error: 'Too many submissions from this IP address. Please try again in 15 minutes.',
    });
  }

  try {
    // Validate request schema
    const result = contactSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed. Please verify your form inputs.',
        errors: result.error.flatten().fieldErrors,
      });
    }

    const data = result.data;

    // Silent honeypot rejection for automated bots
    if (data.website && data.website.length > 0) {
      return res.status(200).json({
        success: true,
        message: 'Your inquiry has been received.',
      });
    }

    // Strip CRLF to prevent email header injection
    const sanitizedData = {
      name: sanitizeHeader(data.name),
      businessName: sanitizeHeader(data.businessName),
      email: sanitizeHeader(data.email),
      phone: sanitizeHeader(data.phone),
      service: sanitizeHeader(data.service),
      message: data.message || '',
    };

    const user = process.env.SMTP_USER || process.env.GMAIL_USER;
    const contactRecipient = process.env.CONTACT_EMAIL || 'aryanraikwar312005@gmail.com';
    const senderAddress = process.env.SMTP_FROM || `"auxra Contact Form" <${user}>`;

    const transporter = getTransporter();

    if (transporter) {
      try {
        // Send notification email to AUXRA
        await transporter.sendMail({
          from: senderAddress,
          to: contactRecipient,
          replyTo: sanitizedData.email,
          subject: `[Project Inquiry] ${sanitizedData.service} - ${sanitizedData.name}`,
          html: generateEmailHTML(sanitizedData),
        });

        // Send auto-reply to client
        await transporter.sendMail({
          from: senderAddress,
          to: sanitizedData.email,
          subject: 'Thank you for contacting auxra',
          html: generateAutoReplyHTML(sanitizedData.name),
        });
      } catch (emailErr) {
        console.error('❌ [SAFE LOG] Email dispatch error occurred in Vercel function.');
        return res.status(500).json({
          success: false,
          error: 'Email delivery encountered an issue. Please contact aryanraikwar312005@gmail.com directly.',
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Your inquiry has been sent successfully. We will be in touch soon!',
    });
  } catch (error) {
    console.error('❌ [SAFE LOG] Vercel serverless contact handler error');
    return res.status(500).json({
      success: false,
      error: 'An internal error occurred. Please try again later.',
    });
  }
}
