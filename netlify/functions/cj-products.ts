import type { Handler } from '@netlify/functions';
import { json } from './_lib/http';

export const handler: Handler = async (event) => {
  if (!process.env.CJ_ACCESS_TOKEN || !process.env.CJ_API_BASE_URL) return json(503, { error: 'CJ_NOT_CONFIGURED' });
  const query = new URLSearchParams(event.rawQuery).get('q') || '';
  const response = await fetch(`${process.env.CJ_API_BASE_URL}/product/list?productName=${encodeURIComponent(query)}`, { headers: { CJAccessToken: process.env.CJ_ACCESS_TOKEN } });
  return { statusCode: response.status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }, body: await response.text() };
};
