# Seguridad — BASALTO

## Frontend (implementado)

- ✅ **Cero** `innerHTML`, `dangerouslySetInnerHTML` o `eval()`. Todo el DOM se renderiza con JSX y `textContent`.
- ✅ Validación estricta de inputs (`maxlength`, `minlength`, regex de email/teléfono sin backtracking catastrófico).
- ✅ Honeypot accesible (clip, no `display:none`).
- ✅ Rate limiting en el botón de envío (30 s) con cooldown visual.
- ✅ Normalización (`trim` + colapso de espacios) antes de validar.
- ✅ Enlaces externos con `rel="noopener noreferrer"` (cuando aplique).

## Headers HTTP (configurar en CDN / servidor)

```http
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' 
https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
