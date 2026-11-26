import { useState, type FormEvent } from 'react';
import { useRateLimit } from '../../hooks/useRateLimit';
import { validateContactForm } from '../../lib/validators';

export interface FormValues {
  name: string;
  contact: string;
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
  contact: '',
  projectType: '',
  description: '',
  website: '',
};

export function useContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [message, setMessage] = useState<FormMessage>({ kind: 'idle', text: '' });
  const { remaining, isLimited, start } = useRateLimit(30);

  const updateField =
    (field: keyof FormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const reset = () => setValues(initialValues);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isLimited) {
      setMessage({
        kind: 'error',
        text: `Espera ${remaining}s antes de enviar otro mensaje.`,
      });
      return;
    }

    // Honeypot: bots lo rellenan, humanos no
    if (values.website !== '') {
      // Fingimos éxito silenciosamente
      return;
    }

    const result = validateContactForm(values);
    if (!result.ok) {
      setMessage({ kind: 'error', text: `Revisa: ${result.errors.join(' · ')}` });
      return;
    }

    // ============================================================
    // Aquí conectarías con tu backend / Formspree / Resend.
    // NUNCA confíes solo en el cliente: revalida en el servidor.
    //
    // Ejemplo:
    // await fetch('/api/contact', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(result.payload),
    // });
    // ============================================================

    setMessage({
      kind: 'success',
      text: 'Mensaje recibido. Te contactaremos en menos de 24h hábiles.',
    });
    start();
    reset();
  };

  return {
    values,
    message,
    isLimited,
    remaining,
    updateField,
    submit,
  };
}
