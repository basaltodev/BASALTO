import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { useRateLimit } from '../../hooks/useRateLimit';
import { validateContactForm } from '../../lib/validators';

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
  const tokenRef = useRef<string | null>(null);
  const tokenFetchedAtRef = useRef<number>(0);

  const fetchToken = useCallback(async (): Promise<string | null> => {
    try {
      const res = await fetch('/api/contact', {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) return null;
      const data = (await res.json()) as { ok?: boolean; token?: string };
      if (data.ok && data.token) {
        tokenRef.current = data.token;
        tokenFetchedAtRef.current = Date.now();
        return data.token;
      }
      return null;
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    void fetchToken();
  }, [fetchToken]);

  const updateField =
    (field: keyof FormValues) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setValues((prev) => ({ ...prev, [field]: e.target.value }));
      };

  const reset = () => {
    setValues(initialValues);
    tokenRef.current = null;
    void fetchToken();
  };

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

    setIsSubmitting(true);
    setMessage({ kind: 'idle', text: '' });

    try {
      let token = tokenRef.current;
      const isStale = Date.now() - tokenFetchedAtRef.current > 9 * 60 * 1000;

      if (!token || isStale) {
        token = await fetchToken();
        if (token) {
          await new Promise((resolve) => setTimeout(resolve, 1300));
        }
      }

      if (!token) {
        throw new Error('No se pudo inicializar una sesión segura. Recarga la página e intenta de nuevo.');
      }

      // Consumir referencia local antes de enviar
      tokenRef.current = null;

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...result.payload,
          website: values.website,
          token,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !data?.ok) {
        void fetchToken();
        throw new Error(
          data?.error || 'No pudimos enviar tu consulta en este momento. Intenta de nuevo en unos minutos.'
        );
      }

      setMessage({
        kind: 'success',
        text: 'Consulta enviada con éxito. Te responderemos en unas horas.',
      });

      start();
      reset();
    } catch (err) {
      setMessage({
        kind: 'error',
        text:
          err instanceof Error && err.message
            ? err.message
            : 'No pudimos enviar tu consulta en este momento. Intenta de nuevo en unos minutos.',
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

