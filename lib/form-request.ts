import { checkRateLimit, getClientIp, isAllowedOrigin } from '@/lib/rate-limit';

const maxBytes = 24 * 1024;

export async function readFormRequest(request: Request, bucket: string) {
  const reject = (status: number, headers?: HeadersInit) =>
    Response.json({ success: false }, { status, headers });
  if (!isAllowedOrigin(request)) return reject(403);
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') return reject(415);
  const ip = getClientIp(request);
  if (ip !== 'unknown') {
    const limit = checkRateLimit(bucket + ':' + ip, 10);
    if (!limit.allowed) return reject(429, { 'Retry-After': String(limit.retryAfterSeconds) });
  }
  if (Number(request.headers.get('content-length')) > maxBytes) return reject(413);
  if (!request.body) return reject(400);

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = '';
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        return reject(413);
      }
      text += decoder.decode(value, { stream: true });
    }
    return { body: JSON.parse(text + decoder.decode()) as unknown };
  } catch {
    return reject(400);
  }
}
