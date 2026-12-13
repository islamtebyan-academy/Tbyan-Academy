import { createSign } from 'node:crypto';
import { unstable_cache } from 'next/cache';
import { getAdminSession } from '@/lib/admin-session';

import { periods, localDay, reportPlan, readTraffic, type Period, type Report } from '@/lib/traffic';

async function accessToken(email: string, privateKey: string, signal: AbortSignal) {
  const encode = (data: object) => Buffer.from(JSON.stringify(data)).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const url = 'https://oauth2.googleapis.com/token';
  const jwt = encode({ alg: 'RS256', typ: 'JWT' }) + '.' + encode({
    iss: email, scope: 'https://www.googleapis.com/auth/analytics.readonly',
    aud: url, exp: now + 3600, iat: now,
  });
  const signature = createSign('RSA-SHA256').update(jwt).sign(privateKey.replace(/\\n/g, '\n'), 'base64url');
  const res = await fetch(url, {
    method: 'POST', signal, cache: 'no-store',
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt + '.' + signature }),
  });
  if (!res.ok) throw Error('OAuth unavailable');
  return (await res.json()).access_token;
}

// Cache only anonymous aggregate metrics, never cookies, tokens, or private student records.
const getTraffic = unstable_cache(async (property: string, period: Period) => {
  const signal = AbortSignal.timeout(11000);
  const token = await accessToken(process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!, process.env.GOOGLE_PRIVATE_KEY!, signal);
  const url = 'https://analyticsdata.googleapis.com/v1beta/properties/' + property + ':batchRunReports';
  const now = new Date();
  const plan = reportPlan(period, localDay(now, 'Africa/Cairo'));
  const query = async (requests: object[]): Promise<Report[]> => {
    const response = await fetch(url, {
      method: 'POST', signal, cache: 'no-store',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ requests }),
    });
    if (!response.ok) throw Error('Analytics request failed');
    const { reports } = await response.json();
    if (!Array.isArray(reports) || reports.length !== requests.length) throw Error('Incomplete report');
    return reports;
  };
  const [core, detail] = await Promise.all([query(plan.core), query(plan.detail).catch(() => undefined)]);
  return readTraffic(period, now, core, detail);
}, ['portal-traffic-v3'], { revalidate: 300 });

export async function GET(request: Request) {
  const headers = { 'Cache-Control': 'private, no-store' };
  const session = await getAdminSession();
  if (!session?.isSuperAdmin) return Response.json({ error: 'Forbidden' }, { status: 403, headers });
  const key = new URL(request.url).searchParams.get('period') || 'week';
  const period = periods.find(item => item === key);
  if (!period) return Response.json({ error: 'Invalid period' }, { status: 400, headers });
  const property = process.env.GA_PROPERTY_ID;
  if (property && process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL && process.env.GOOGLE_PRIVATE_KEY) {
    try {
      return Response.json(await getTraffic(property, period), { headers });
    } catch {
      console.warn('Analytics unavailable');
    }
  }
  return Response.json({ error: 'Unavailable' }, { status: 503, headers });
}
