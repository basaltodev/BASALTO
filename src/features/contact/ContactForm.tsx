import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Textarea } from '../../components/ui/Textarea';
import { cn } from '../../lib/utils';
import { useContactForm } from './useContactForm';

export function ContactForm() {
  const {
    values,
    message,
    isLimited,
    isSubmitting,
    remaining,
    updateField,
    submit,
  } = useContactForm();

  const submitLabel = isSubmitting
    ? 'Enviando...'
    : isLimited
      ? `Espera ${remaining}s`
      : 'Enviar mensaje';

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
      noValidate
    >
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="website">No completar este campo</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={updateField('website')}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input
            id="name"
            label="Nombre *"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            placeholder="Tu nombre completo"
            value={values.name}
            onChange={updateField('name')}
          />
        </div>

        <div className="sm:col-span-2">
          <Input
            id="email"
            type="email"
            label="Email *"
            required
            maxLength={120}
            autoComplete="email"
            placeholder="tu@email.com"
            value={values.email}
            onChange={updateField('email')}
          />
        </div>

        <div className="sm:col-span-2">
          <Select
            id="projectType"
            label="¿Qué necesitas construir? *"
            required
            value={values.projectType}
            onChange={updateField('projectType')}
          >
            <option value="" disabled>
              Selecciona una opción
            </option>
            <option value="saas">Plataforma SaaS / Sistema interno</option>
            <option value="ecommerce">Web corporativa / E-commerce</option>
            <option value="automation">
              Automatización / Integración de APIs
            </option>
            <option value="other">Otro (cuéntanos abajo)</option>
          </Select>
        </div>

        <div className="sm:col-span-2">
          <Textarea
            id="description"
            label="Breve descripción *"
            required
            minLength={10}
            maxLength={1000}
            rows={4}
            placeholder="¿Qué problema quieres resolver? ¿Con qué herramientas trabajas hoy?"
            value={values.description}
            onChange={updateField('description')}
            hint={`Máximo 1000 caracteres. ${values.description.length}/1000`}
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={isLimited || isSubmitting}
        className="mt-6 w-full"
      >
        {submitLabel}
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            d="M3 11L11 3M11 3H5M11 3v6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Button>

      <p
        className={cn(
          'mt-4 text-[13px] min-h-[1.2em]',
          message.kind === 'error' && 'text-red-400',
          message.kind === 'success' && 'text-emerald',
          message.kind === 'idle' && 'text-muted'
        )}
        role="alert"
        aria-live="polite"
      >
        {message.text}
      </p>

      <p className="mt-4 text-[11.5px] text-muted/70 leading-relaxed">
        Al enviar aceptas que guardemos tus datos para responder a tu consulta.
        No compartimos información con terceros. Puedes solicitar la eliminación
        en cualquier momento.
      </p>
    </form>
  );
}

