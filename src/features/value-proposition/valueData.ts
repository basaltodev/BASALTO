export interface ValueItem {
  id: string;
  title: string;
  description: string;
  span: 'wide' | 'normal';
  icon: 'code' | 'shield' | 'layout' | 'users';
}

export const valueData: ValueItem[] = [
  {
    id: 'custom-dev',
    title: 'Desarrollo Web & Sistemas a Medida',
    description:
      'Construimos la herramienta exacta que tu operación necesita — sin plantillas pesadas ni funcionalidades que nadie usa. Cada decisión técnica responde a un problema real.',
    span: 'wide',
    icon: 'code',
  },
  {
    id: 'security',
    title: 'Seguridad desde la Base',
    description:
      'Código limpio, protección contra vulnerabilidades comunes (OWASP Top 10), cifrado de datos sensibles y buenas prácticas desde la primera línea.',
    span: 'normal',
    icon: 'shield',
  },
  {
    id: 'uiux',
    title: 'Diseño UI/UX Cómodo e Intuitivo',
    description:
      'Interfaces modernas pensadas para que tus clientes o tu equipo las usen sin curva de aprendizaje. Reducimos fricción, no la añadimos.',
    span: 'normal',
    icon: 'layout',
  },
  {
    id: 'direct',
    title: 'Trato Directo con los Fundadores',
    description:
      'Sin intermediarios ni teléfonos descompuestos: comunicación transparente, entregas semanales verificables y el código 100% tuyo desde el primer commit.',
    span: 'wide',
    icon: 'users',
  },
];
