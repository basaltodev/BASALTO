<div align="center">

<img src="./public/logo.jpg" alt="BASALTO logo" width="88" height="88" />

# BASALTO

### Estudio independiente de desarrollo web & software a medida.

**Tres especialistas. Cero burocracia. Código 100% tuyo.**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white&labelColor=09090B)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white&labelColor=09090B)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white&labelColor=09090B)](https://vitejs.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=09090B)](https://tailwindcss.com)
[![Bun](https://img.shields.io/badge/Bun-1.1-000000?style=for-the-badge&logo=bun&logoColor=white&labelColor=09090B)](https://bun.sh)

[![License: MIT](https://img.shields.io/badge/License-MIT-3B82F6?style=for-the-badge&labelColor=09090B)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-10B981?style=for-the-badge&labelColor=09090B)](#-contribuir)

[Sitio web](https://basalto.dev) · [Contacto](mailto:hola@basalto.dev) · [Issues](../../issues)

</div>

---

## Tabla de contenidos

- [Sobre el proyecto](#-sobre-el-proyecto)
- [Stack técnico](#-stack-técnico)
- [Quick start](#-quick-start)
- [Arquitectura del proyecto](#-arquitectura-del-proyecto)
- [Design system](#-design-system)
- [Seguridad](#-seguridad)
- [Scripts disponibles](#-scripts-disponibles)
- [Deploy](#-deploy)
- [Contribuir](#-contribuir)
- [Licencia](#-licencia)

---

## 🎯 Sobre el proyecto

**BASALTO** es la landing page oficial de un estudio independiente de desarrollo web y software a medida fundado por tres socios.

El objetivo no es vender humo: es mostrar con claridad qué hacemos, cómo trabajamos y quién está detrás. Nada de métricas inventadas ni casos de éxito de fantasía — preferimos mostrar **prototipos técnicos reales**.

> **Filosofía:** pocos proyectos a la vez, trato directo con los fundadores, código 100% del cliente.

### Lo que vas a encontrar

- ⚡ **Hero con diagrama de arquitectura** en SVG puro (sin imágenes pesadas ni stock falso).
- 🎴 **Bento grid** de propuesta de valor con glow radial que sigue al cursor.
- 🧪 **Demos técnicas** de las tres verticales del estudio (SaaS, e-commerce, automatización).
- 📜 **Proceso transparente** en cuatro pasos.
- 📬 **Formulario blindado**: honeypot + rate limit + validación defensiva.

---

## 🛠 Stack técnico

| Capa | Tecnología | Propósito |
|------|-----------|-----------|
| **Framework** | React 18 | UI declarativa con hooks |
| **Lenguaje** | TypeScript 5.5 | Tipado estricto end-to-end |
| **Bundler** | Vite 5 | Dev server HMR + build optimizado |
| **Estilos** | Tailwind CSS 3 | Utility-first + design tokens |
| **Runtime** | **Bun 1.1** | Instalación y scripts ultra-rápidos |
| **Utilidades** | `clsx` + `tailwind-merge` | Composición de clases tipada |

---

## 🚀 Quick start

### Requisitos

- [**Bun**](https://bun.sh) `>= 1.1` — instalalo con `curl -fsSL https://bun.sh/install | bash`

### Instalación

```bash
# 1. Clonar el repo
git clone https://github.com/<tu-usuario>/basalto-landing.git
cd basalto-landing

# 2. Instalar dependencias (Bun)
bun install

# 3. Levantar el dev server
bun dev
```

Abrí [http://localhost:5173](http://localhost:5173) en el navegador.

### Build de producción

```bash
bun run build
bun preview
```

<!--
📸 Screenshots (opcional): agregá tus capturas a ./docs/ y descomentá:

![Hero](./docs/screenshot-hero.png)
![Bento grid](./docs/screenshot-bento.png)
![Contacto](./docs/screenshot-contact.png)
-->

---

## 🏗 Arquitectura del proyecto

Seguimos **Scream Architecture**: cada feature vive en su carpeta, agrupada por dominio de negocio — no por tipo de archivo.

```
src/
├── components/ui/          # Primitivos reusables (estilo shadcn, sin Radix)
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Input.tsx
│   ├── Select.tsx
│   ├── Textarea.tsx
│   ├── Badge.tsx
│   └── Logo.tsx
│
├── features/               # Una carpeta por dominio funcional
│   ├── navigation/         # Navbar sticky + menú móvil
│   ├── hero/               # Hero + diagrama SVG
│   ├── value-proposition/  # Bento grid
│   ├── demos/              # Demos técnicas
│   ├── process/            # Cómo trabajamos
│   ├── team/               # Equipo
│   ├── contact/            # Formulario blindado
│   └── footer/
│
├── hooks/                  # Hooks reusables
│   ├── useCardGlow.ts      # Efecto radial mouse-tracking
│   └── useRateLimit.ts     # Cooldown del formulario
│
├── lib/                    # Utilidades puras
│   ├── utils.ts            # cn() — clsx + tailwind-merge
│   ├── validators.ts       # Regex + normalización
│   └── brand.ts            # Constantes de marca
│
├── App.tsx
├── main.tsx
└── index.css               # Tokens + keyframes
```

### ¿Por qué Scream Architecture?

- **Borra una carpeta, no rompes el resto.** Cada feature es autónoma.
- **Onboarding en minutos.** `src/features/demos/` te dice exactamente qué hace sin abrir el archivo.
- **Escalable sin convenciones.** Si mañana agregamos `/blog` o `/pricing`, no hay que reordenar nada.

---

## 🎨 Design system

Todos los tokens viven en `tailwind.config.js` y `src/index.css`.

### Paleta

| Token | Valor | Uso |
|-------|-------|-----|
| `bg` | `#09090B` | Fondo principal (Obsidian) |
| `surface` | `#121215` | Superficies de tarjetas |
| `border` | `rgba(255,255,255,0.08)` | Bordes sutiles |
| `ink` | `#FAFAFA` | Texto principal |
| `muted` | `#A1A1AA` | Texto secundario |
| `accent` | `#3B82F6` | Acento principal (azul eléctrico) |
| `glow` | `#60A5FA` | Highlights / glow del logo |
| `emerald` | `#10B981` | Acento de seguridad |

### Tipografía

- **`Plus Jakarta Sans`** — encabezados y cuerpo (`tracking-[-0.03em]` en H1/H2)
- **`JetBrains Mono`** — etiquetas técnicas, badges, código

### Motion

- Todas las transiciones usan `cubic-bezier(0.16, 1, 0.3, 1)` (`ease-smooth`).
- Respetamos `prefers-reduced-motion` globalmente.

---

## 🔐 Seguridad

Checklist completo en [**SECURITY.md**](./SECURITY.md). Resumen:

| Vector | Mitigación |
|--------|-----------|
| **XSS** | Cero `innerHTML` / `dangerouslySetInnerHTML` / `eval()` |
| **Spam** | Honeypot accesible + rate limit (30 s) |
| **Inyección** | Validación estricta (`maxlength`, regex sin backtracking) |
| **CSRF** | Revalidación server-side obligatoria |
| **Clickjacking** | `X-Frame-Options: DENY` (headers documentados) |
| **MIME sniffing** | `X-Content-Type-Options: nosniff` |
| **HTTPS** | `Strict-Transport-Security` (HSTS) |
| **Info leak** | `Referrer-Policy: strict-origin-when-cross-origin` |

Los headers recomendados para el CDN/servidor están documentados en [`index.html`](./index.html) y [`SECURITY.md`](./SECURITY.md).

---

## 📜 Scripts disponibles

```bash
bun dev           # Dev server con HMR en :5173
bun run build     # Build de producción (tsc -b + vite build)
bun preview       # Preview del build local
bun run typecheck # Solo TypeScript, sin emitir
```

> 💡 **¿Por qué Bun?** Instalación ~10× más rápida que npm, lockfile binario (`bun.lockb`), ejecución nativa de TypeScript.

---

## 🚢 Deploy

Compatible con cualquier plataforma que soporte builds de Vite.

### Vercel (recomendado)

```bash
bunx vercel
```

### Netlify

```bash
bunx netlify deploy --prod
```

### Estático

```bash
bun run build
# → subí el contenido de ./dist a tu CDN
```

**No olvides configurar los headers HTTP** en tu plataforma (ver [`SECURITY.md`](./SECURITY.md)).

---

## 🤝 Contribuir

Este proyecto es la landing oficial del estudio, pero aceptamos issues y PRs relacionados con:

- 🐛 Bugs de accesibilidad o responsive
- ⚡ Optimizaciones de performance
- 🔐 Mejoras de seguridad
- ✨ Refinamientos de UI/UX alineados al design system

Antes de abrir un PR:

```bash
bun run typecheck   # debe pasar sin errores
bun run build       # debe compilar
```

---

## 📄 Licencia

Distribuido bajo **MIT**. Ver [`LICENSE`](./LICENSE).

---

<div align="center">
  <sub>Hecho con criterio, no con plantillas.</sub>
  <br />
  <sub><strong>BASALTO</strong> © 2025</sub>
</div>
