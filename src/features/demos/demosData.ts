export type DemoVisual = 'saas' | 'ecom' | 'automation';

export interface DemoItem {
  id: string;
  title: string;
  description: string;
  stack: string[];
  visual: DemoVisual;
}

export const demosData: DemoItem[] = [
  {
    id: 'saas',
    title: 'Plataforma SaaS / Gestión Interna',
    description:
      'Panel administrativo con roles de usuario, reportes en tiempo real y control de stock u operaciones. Reemplaza planillas y procesos manuales.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind'],
    visual: 'saas',
  },
  {
    id: 'ecom',
    title: 'Web Corporativa & E-commerce',
    description:
      'Sitio ultrarrápido optimizado para SEO, conversión y pasarelas de pago integradas. Core Web Vitals en verde por defecto.',
    stack: ['Next.js', 'Stripe', 'Tailwind', 'Vercel'],
    visual: 'ecom',
  },
  {
    id: 'automation',
    title: 'Automatización e Integración de APIs',
    description:
      'Conexión entre herramientas de negocio (CRM, WhatsApp, facturación) para eliminar tareas manuales repetitivas y errores humanos.',
    stack: ['Node.js', 'TypeScript', 'Webhooks', 'REST'],
    visual: 'automation',
  },
];
