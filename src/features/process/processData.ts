export interface ProcessStep {
  num: string;
  title: string;
  description: string;
  accent?: 'emerald';
}

export const processData: ProcessStep[] = [
  {
    num: '01',
    title: 'Entendemos tu negocio',
    description:
      'Reunión sin cargo para definir alcance real, prioridades y restricciones. Sin compromiso.',
  },
  {
    num: '02',
    title: 'Prototipo Visual',
    description:
      'Ves cómo quedará antes de escribir la primera línea de código. Iteramos hasta el visto bueno.',
  },
  {
    num: '03',
    title: 'Desarrollo Iterativo',
    description:
      'Avances reales cada semana en un entorno de staging accesible. Sin reportes de PowerPoint.',
  },
  {
    num: '04',
    title: 'Entrega y Soporte',
    description:
      'Despliegue seguro, documentación y un periodo de acompañamiento post-lanzamiento.',
    accent: 'emerald',
  },
];
