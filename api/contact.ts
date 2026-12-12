const env =
  (globalThis as { process?: { env?: Record<string, string | undefined> } })
    .process?.env ?? {};

const DEFAULT_TO_EMAIL = 'basaltodev2002@gmail.com';
const DEFAULT_SIGNING_SECRET = 'basalto-contact-hmac-v1-set-CONTACT_SECRET-in-vercel';

const TOKEN_MIN_AGE_MS = 1_200;
const TOKEN_MAX_AGE_MS = 10 * 60 * 1_000;
const RATE_WINDOW_MS = 15 * 60 * 1_000;
const COOLDOWN_MS = 30 * 1_000;
const MAX_POSTS_PER_WINDOW = 3;
const MAX_TOKENS_PER_WINDOW = 12;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const PROJECT_TYPE_LABELS: Record<string, string> = {
  saas: 'Plataforma SaaS / Sistema interno',
  ecommerce: 'Web corporativa / E-commerce',
  automation: 'Automatización / Integración de APIs',
  other: 'Otro',
};

interface RateBucket {
  timestamps: number[];
  lastSubmitAt: number;
}

const usedNonces = new Map<string, number>();
const postBuckets = new Map<string, RateBucket>();
const tokenBuckets = new Map<string, number[]>();

function json(data: unknown, status = 200, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      ...extraHeaders,
    },
  });
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function isAllowedOrigin(request: Request): boolean {
  const host =
    request.headers.get('x-forwarded-host') || request.headers.get('host');
  if (!host) return false;

  const source =
    request.headers.get('origin') || request.headers.get('referer');
  if (!source) return false;

  try {
    return new URL(source).host === host;
  } catch {
    return false;
  }
}

function cleanupMemory(now: number): void {
  for (const [nonce, expiresAt] of usedNonces.entries()) {
    if (expiresAt <= now) usedNonces.delete(nonce);
  }
  for (const [ip, bucket] of postBuckets.entries()) {
    bucket.timestamps = bucket.timestamps.filter((t) => now - t < RATE_WINDOW_MS);
    if (bucket.timestamps.length === 0 && now - bucket.lastSubmitAt > RATE_WINDOW_MS) {
      postBuckets.delete(ip);
    }
  }
  for (const [ip, list] of tokenBuckets.entries()) {
    const fresh = list.filter((t) => now - t < RATE_WINDOW_MS);
    if (fresh.length === 0) tokenBuckets.delete(ip);
    else tokenBuckets.set(ip, fresh);
  }
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function randomHex(byteLength = 16): string {
  const buf = new Uint8Array(byteLength);
  crypto.getRandomValues(buf);
  return bytesToHex(buf);
}

async function signPayload(payload: string): Promise<string> {
  const secret = env.CONTACT_SECRET || DEFAULT_SIGNING_SECRET;
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(payload));
  return bytesToHex(new Uint8Array(signature));
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function normalize(str: unknown): string {
  return String(str ?? '').replace(/\s+/g, ' ').trim();
}

export async function GET(request: Request): Promise<Response> {
  if (!isAllowedOrigin(request)) {
    return json({ ok: false, error: 'Origen no permitido.' }, 403);
  }

  const now = Date.now();
  cleanupMemory(now);

  const ip = getClientIp(request);
  const recent = (tokenBuckets.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);

  if (recent.length >= MAX_TOKENS_PER_WINDOW) {
    return json(
      { ok: false, error: 'Demasiadas solicitudes. Intenta nuevamente en unos minutos.' },
      429,
      { 'Retry-After': '60' }
    );
  }

  recent.push(now);
  tokenBuckets.set(ip, recent);

  const nonce = randomHex(16);
  const ts = String(now);
  const ua = (request.headers.get('user-agent') || '').slice(0, 120);
  const signature = await signPayload(`${nonce}.${ts}.${ip}.${ua}`);

  return json({
    ok: true,
    token: `${nonce}.${ts}.${signature}`,
  });
}

export async function POST(request: Request): Promise<Response> {
  if (!isAllowedOrigin(request)) {
    return json({ ok: false, error: 'Origen no permitido.' }, 403);
  }

  const now = Date.now();
  cleanupMemory(now);

  const ip = getClientIp(request);
  const bucket = postBuckets.get(ip) ?? { timestamps: [], lastSubmitAt: 0 };
  bucket.timestamps = bucket.timestamps.filter((t) => now - t < RATE_WINDOW_MS);

  if (bucket.lastSubmitAt > 0 && now - bucket.lastSubmitAt < COOLDOWN_MS) {
    const waitSec = Math.ceil((COOLDOWN_MS - (now - bucket.lastSubmitAt)) / 1000);
    return json(
      { ok: false, error: `Espera ${waitSec}s antes de enviar otro mensaje.` },
      429,
      { 'Retry-After': String(waitSec) }
    );
  }

  if (bucket.timestamps.length >= MAX_POSTS_PER_WINDOW) {
    return json(
      { ok: false, error: 'Límite de envíos alcanzado. Intenta más tarde.' },
      429,
      { 'Retry-After': '300' }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: 'Formato de solicitud inválido.' }, 400);
  }

  // Honeypot: respuesta exitosa falsa para bots
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return json({ ok: true });
  }

  // Verificación de token de un solo uso (Anti-Replay)
  const rawToken = typeof body.token === 'string' ? body.token.trim() : '';
  const parts = rawToken.split('.');
  if (parts.length !== 3) {
    return json({ ok: false, error: 'Token de seguridad inválido.' }, 403);
  }

  const [nonce, tsStr, providedSig] = parts;
  const ts = Number(tsStr);
  if (!nonce || !Number.isFinite(ts) || !providedSig) {
    return json({ ok: false, error: 'Token de seguridad malformado.' }, 403);
  }

  if (usedNonces.has(nonce)) {
    return json(
      { ok: false, error: 'Esta solicitud ya fue procesada. Envía una nueva consulta.' },
      403
    );
  }

  const age = now - ts;
  if (age < TOKEN_MIN_AGE_MS) {
    return json(
      { ok: false, error: 'Envío demasiado rápido. Intenta nuevamente.' },
      429
    );
  }

  if (age > TOKEN_MAX_AGE_MS) {
    return json(
      { ok: false, error: 'La sesión del formulario expiró. Intenta enviar de nuevo.' },
      401
    );
  }

  const ua = (request.headers.get('user-agent') || '').slice(0, 120);
  const expectedSig = await signPayload(`${nonce}.${tsStr}.${ip}.${ua}`);
  if (!constantTimeEqual(providedSig, expectedSig)) {
    return json({ ok: false, error: 'Firma de seguridad inválida.' }, 403);
  }

  // Marcar nonce como consumido inmediatamente para bloquear cualquier replay
  usedNonces.set(nonce, now + TOKEN_MAX_AGE_MS);

  // Validación estricta de campos en servidor
  const name = normalize(body.name);
  const email = normalize(body.email);
  const projectType = normalize(body.projectType);
  const description = normalize(body.description);

  if (name.length < 2 || name.length > 80) {
    return json({ ok: false, error: 'Nombre inválido (2–80 caracteres).' }, 400);
  }
  if (!EMAIL_RE.test(email) || email.length > 120) {
    return json({ ok: false, error: 'Email inválido.' }, 400);
  }
  if (!projectType || !(projectType in PROJECT_TYPE_LABELS)) {
    return json({ ok: false, error: 'Tipo de proyecto inválido.' }, 400);
  }
  if (description.length < 10 || description.length > 1000) {
    return json({ ok: false, error: 'Descripción entre 10 y 1000 caracteres.' }, 400);
  }

  const projectLabel = PROJECT_TYPE_LABELS[projectType];
  const toEmail = env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;

  try {
    if (env.RESEND_API_KEY) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: env.RESEND_FROM_EMAIL || 'BASALTO Web <onboarding@resend.dev>',
          to: [toEmail],
          reply_to: email,
          subject: projectLabel,
          text: [
            `Nombre: ${name}`,
            `Email: ${email}`,
            `Proyecto: ${projectLabel}`,
            '',
            'Mensaje:',
            description,
          ].join('\n'),
        }),
      });

      if (!resendRes.ok) {
        throw new Error('Error al enviar con Resend');
      }
    } else {
      const host =
        request.headers.get('x-forwarded-host') || request.headers.get('host') || 'localhost';
      const proto = request.headers.get('x-forwarded-proto') || 'https';
      const siteOrigin = request.headers.get('origin') || `${proto}://${host}`;
      const siteReferer = request.headers.get('referer') || `${siteOrigin}/`;

      const formSubmitRes = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(toEmail)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Origin: siteOrigin,
            Referer: siteReferer,
            'User-Agent': request.headers.get('user-agent') || 'Mozilla/5.0',
          },
          body: JSON.stringify({
            Nombre: name,
            Email: email,
            Mensaje: description,
            _subject: projectLabel,
            _replyto: email,
            _template: 'table',
            _captcha: 'false',
          }),
        }
      );

      const fsData = (await formSubmitRes.json().catch(() => null)) as
        | { success?: boolean | string }
        | null;

      if (!formSubmitRes.ok || !(fsData?.success === true || fsData?.success === 'true')) {
        throw new Error('Error al entregar el correo');
      }
    }

    bucket.timestamps.push(now);
    bucket.lastSubmitAt = now;
    postBuckets.set(ip, bucket);

    return json({ ok: true });
  } catch {
    return json(
      {
        ok: false,
        error: 'No pudimos enviar tu consulta en este momento. Intenta de nuevo en unos minutos.',
      },
      502
    );
  }
}

