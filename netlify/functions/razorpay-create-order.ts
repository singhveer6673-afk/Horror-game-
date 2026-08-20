import type { Handler } from '@netlify/functions';
import Razorpay from 'razorpay';
import { z } from 'zod';
import { priceCart } from './_lib/catalog';
import { json } from './_lib/http';

const requestSchema = z.object({ items: z.array(z.object({ productId: z.string(), quantity: z.number().int().positive().max(10) })).min(1) });

export const handler: Handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { error: 'METHOD_NOT_ALLOWED' });
  try {
    const body = requestSchema.parse(JSON.parse(event.body || '{}'));
    const totals = priceCart(body.items);
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) return json(503, { error: 'RAZORPAY_NOT_CONFIGURED' });
    const razorpay = new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET });
    const order = await razorpay.orders.create({ amount: totals.totalInr * 100, currency: 'INR', receipt: `masti_${Date.now()}`, notes: { source: 'masti-mart' } });
    return json(200, { order, keyId: process.env.RAZORPAY_KEY_ID, totals });
  } catch (error) {
    return json(400, { error: error instanceof Error ? error.message : 'INVALID_REQUEST' });
  }
};
