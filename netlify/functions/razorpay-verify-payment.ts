import type { Handler } from '@netlify/functions';
import crypto from 'node:crypto';
import { z } from 'zod';
import { json } from './_lib/http';

const requestSchema = z.object({ razorpay_order_id: z.string(), razorpay_payment_id: z.string(), razorpay_signature: z.string() });

export const handler: Handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { error: 'METHOD_NOT_ALLOWED' });
  try {
    if (!process.env.RAZORPAY_KEY_SECRET) return json(503, { error: 'RAZORPAY_NOT_CONFIGURED' });
    const body = requestSchema.parse(JSON.parse(event.body || '{}'));
    const expected = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(`${body.razorpay_order_id}|${body.razorpay_payment_id}`).digest('hex');
    if (!crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(body.razorpay_signature))) return json(400, { error: 'PAYMENT_SIGNATURE_INVALID' });
    return json(200, { status: 'PAID_VERIFIED' });
  } catch {
    return json(400, { error: 'INVALID_REQUEST' });
  }
};
