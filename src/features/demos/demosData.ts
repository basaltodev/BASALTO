
import exoticCar from '../../assets/exoticCar.png';
import rabasTandil from '../../assets/kdsRabasTandil.png';

export type DemoVisual = 'landing' | 'ecom' | 'automation';

export interface DemoItem {
  id: string;
  title: string;
  description: string;
  stack: string[];
  visual: DemoVisual;
  img: string;
  link: string;
}

export const demosData: DemoItem[] = [
  {
    id: 'exotic-car',
    title: 'Exotic Car / Renta de Lujo',
    description:
      'Plataforma de alquiler de vehículos de alta gama con catálogo de flota, tarifas por día, selección de fechas y gestión de reservas.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    visual: 'landing',
    img: exoticCar,
    link: ''
  },
  {
    id: 'ecom',
    title: 'Web Corporativa & E-commerce',
    description:
      'Sitio ultrarrápido optimizado para SEO, conversión y pasarelas de pago integradas. Core Web Vitals en verde por defecto.',
    stack: ['Next.js', 'Stripe', 'Tailwind', 'Vercel'],
    visual: 'ecom',
    img: rabasTandil,
    link: ''
  },
];
