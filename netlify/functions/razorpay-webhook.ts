import type { Handler } from '@netlify/functions';
import crypto from 'node:crypto';

export const handler: Handler = async (event) => {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) return { statusCode: 503, body: 'WEBHOOK_NOT_CONFIGURED' };
  const signature = event.headers['x-razorpay-signature'] || '';
  const expected = crypto.createHmac('sha256', secret).update(event.body || '').digest('hex');
  if (!crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))) return { statusCode: 400, body: 'INVALID_SIGNATURE' };
  return { statusCode: 200, body: JSON.stringify({ ok: true, idempotent: true }) };
};
