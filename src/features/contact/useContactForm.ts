import { useState, type FormEvent } from 'react';
import { useRateLimit } from '../../hooks/useRateLimit';
import { BRAND } from '../../lib/brand';
import { validateContactForm } from '../../lib/validators';

const PROJECT_TYPE_LABELS: Record<string, string> = {
  saas: 'Plataforma SaaS / Sistema interno',
  ecommerce: 'Web corporativa / E-commerce',
  automation: 'Automatización / Integración de APIs',
  other: 'Otro',
};

export interface FormValues {
  name: string;
  email: string;
  projectType: string;
  description: string;
  website: string; // honeypot
}

export type MessageKind = 'idle' | 'error' | 'success';

export interface FormMessage {
  kind: MessageKind;
  text: string;
}

const initialValues: FormValues = {
  name: '',
  email: '',
  projectType: '',
  description: '',
  website: '',
};

export function useContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [message, setMessage] = useState<FormMessage>({ kind: 'idle', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { remaining, isLimited, start } = useRateLimit(30);

  const updateField =
    (field: keyof FormValues) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setValues((prev) => ({ ...prev, [field]: e.target.value }));
      };

  const reset = () => setValues(initialValues);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (isLimited) {
      setMessage({
        kind: 'error',
        text: `Espera ${remaining}s antes de enviar otro mensaje.`,
      });
      return;
    }

    if (values.website !== '') {
      return;
    }

    const result = validateContactForm(values);
    if (!result.ok || !result.payload) {
      setMessage({ kind: 'error', text: `Revisa: ${result.errors.join(' · ')}` });
      return;
    }

    const { name, email, projectType, description } = result.payload;
    const projectLabel = PROJECT_TYPE_LABELS[projectType] ?? projectType;

    setIsSubmitting(true);
    setMessage({ kind: 'idle', text: '' });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${BRAND.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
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
      });

      const data = (await response.json().catch(() => null)) as
        | { success?: boolean | string; message?: string }
        | null;

      const succeeded =
        response.ok && (data?.success === true || data?.success === 'true');

      if (!succeeded) {
        throw new Error(data?.message || 'Error al enviar el formulario');
      }

      setMessage({
        kind: 'success',
        text: 'Consulta enviada con éxito. Te responderemos en unas horas.',
      });

      start();
      reset();
    } catch {
      setMessage({
        kind: 'error',
        text: 'No pudimos enviar tu consulta en este momento. Intenta de nuevo en unos minutos.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    values,
    message,
    isLimited,
    isSubmitting,
    remaining,
    updateField,
    submit,
  };
}

