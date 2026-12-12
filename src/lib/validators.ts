/**
- Validadores del formulario de contacto.
- Regex simples y sin backtracking catastrófico.
 */

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalize(str: string): string {
  return String(str).replace(/\s+/g, ' ').trim();
}

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(normalize(value));
}

export interface ContactPayload {
  name: string;
  email: string;
  projectType: string;
  description: string;
}

export interface ValidationResult {
  ok: boolean;
  errors: string[];
  payload?: ContactPayload;
}

export function validateContactForm(raw: {
  name: string;
  email: string;
  projectType: string;
  description: string;
}): ValidationResult {
  const name = normalize(raw.name);
  const email = normalize(raw.email);
  const projectType = String(raw.projectType || '');
  const description = raw.description.replace(/\s+/g, ' ').trim();

  const errors: string[] = [];
  if (name.length < 2 || name.length > 80) errors.push('nombre inválido (2–80)');
  if (!isValidEmail(email)) errors.push('email inválido');
  if (!projectType) errors.push('selecciona un tipo de proyecto');
  if (description.length < 10 || description.length > 1000)
    errors.push('descripción entre 10 y 1000 caracteres');

  if (errors.length) return { ok: false, errors };

  return { ok: true, errors: [], payload: { name, email, projectType, description } };
}

