/**
 * Validadores del formulario de contacto.
 * Regex simples y sin backtracking catastrófico.
 */

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_RE = /^\+?[\d\s\-()]{7,20}$/;

export function normalize(str: string): string {
  return String(str).replace(/\s+/g, ' ').trim();
}

export function isValidContact(value: string): boolean {
  const v = value.trim();
  return EMAIL_RE.test(v) || PHONE_RE.test(v);
}

export interface ContactPayload {
  name: string;
  contact: string;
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
  contact: string;
  projectType: string;
  description: string;
}): ValidationResult {
  const name = normalize(raw.name);
  const contact = normalize(raw.contact);
  const projectType = String(raw.projectType || '');
  const description = raw.description.replace(/\s+/g, ' ').trim();

  const errors: string[] = [];
  if (name.length < 2 || name.length > 80) errors.push('nombre inválido (2–80)');
  if (!isValidContact(contact)) errors.push('email o WhatsApp inválido');
  if (!projectType) errors.push('selecciona un tipo de proyecto');
  if (description.length < 10 || description.length > 1000)
    errors.push('descripción entre 10 y 1000 caracteres');

  if (errors.length) return { ok: false, errors };

  return { ok: true, errors: [], payload: { name, contact, projectType, description } };
}
