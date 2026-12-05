import type { DemoVisual } from './demosData';

export function Landing() {
  return (
    <svg viewBox="0 0 400 176" className="w-full h-full" aria-hidden="true">
      <rect x="20" y="20" width="360" height="136" rx="10" fill="#121215" stroke="rgba(255,255,255,0.08)" />
      <rect x="20" y="20" width="90" height="136" rx="10" fill="#0D0D10" />
      <rect x="32" y="36" width="66" height="6" rx="3" fill="rgba(255,255,255,0.15)" />
      <rect x="32" y="52" width="50" height="5" rx="2.5" fill="rgba(255,255,255,0.08)" />
      <rect x="32" y="64" width="56" height="5" rx="2.5" fill="rgba(255,255,255,0.08)" />
      <rect x="32" y="76" width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.08)" />
      <rect x="126" y="36" width="100" height="22" rx="5" fill="rgba(59,130,246,0.12)" stroke="rgba(59,130,246,0.35)" />
      <rect x="234" y="36" width="120" height="22" rx="5" fill="rgba(255,255,255,0.04)" />
      <rect x="126" y="72" width="228" height="60" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" />
      <path
        d="M136 120 L166 100 L196 108 L226 84 L256 96 L286 78 L316 88 L346 68"
        stroke="#3B82F6"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="346" cy="68" r="3" fill="#3B82F6" />
    </svg>
  );
}

export function EcomVisual() {
  return (
    <svg viewBox="0 0 400 176" className="w-full h-full" aria-hidden="true">
      <rect x="40" y="24" width="320" height="40" rx="8" fill="#121215" stroke="rgba(255,255,255,0.08)" />
      <rect x="56" y="40" width="60" height="8" rx="4" fill="rgba(255,255,255,0.18)" />
      <rect x="290" y="38" width="54" height="12" rx="6" fill="rgba(59,130,246,0.5)" />
      <rect x="40" y="76" width="150" height="80" rx="8" fill="#121215" stroke="rgba(255,255,255,0.08)" />
      <rect x="56" y="92" width="70" height="6" rx="3" fill="rgba(255,255,255,0.15)" />
      <rect x="56" y="104" width="110" height="4" rx="2" fill="rgba(255,255,255,0.08)" />
      <rect x="56" y="114" width="90" height="4" rx="2" fill="rgba(255,255,255,0.08)" />
      <rect x="56" y="132" width="40" height="10" rx="5" fill="#3B82F6" />
      <rect x="210" y="76" width="150" height="80" rx="8" fill="#121215" stroke="rgba(255,255,255,0.08)" />
      <rect x="226" y="92" width="60" height="60" rx="6" fill="rgba(59,130,246,0.1)" stroke="rgba(59,130,246,0.25)" />
      <rect x="296" y="92" width="50" height="6" rx="3" fill="rgba(255,255,255,0.15)" />
      <rect x="296" y="104" width="42" height="4" rx="2" fill="rgba(255,255,255,0.08)" />
      <rect x="296" y="114" width="36" height="4" rx="2" fill="rgba(255,255,255,0.08)" />
      <rect x="296" y="130" width="30" height="8" rx="4" fill="rgba(16,185,129,0.6)" />
    </svg>
  );
}

export function AutomationVisual() {
  return (
    <svg viewBox="0 0 400 176" className="w-full h-full" aria-hidden="true">
      <g stroke="rgba(59,130,246,0.4)" strokeWidth="1.2" fill="none">
        <path d="M80 88 Q 140 88 200 88" />
        <path d="M200 88 Q 260 40 320 40" />
        <path d="M200 88 Q 260 88 320 88" />
        <path d="M200 88 Q 260 136 320 136" />
      </g>
      <rect x="168" y="68" width="64" height="40" rx="8" fill="#121215" stroke="rgba(59,130,246,0.5)" />
      <circle cx="184" cy="88" r="3" fill="#3B82F6" />
      <circle cx="184" cy="88" r="8" fill="rgba(59,130,246,0.2)" className="pulse-dot" />
      <text x="194" y="92" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#FAFAFA">hub</text>
      <g>
        <rect x="56" y="72" width="48" height="32" rx="6" fill="#121215" stroke="rgba(255,255,255,0.1)" />
        <text x="72" y="92" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#A1A1AA">crm</text>
      </g>
      <g>
        <rect x="316" y="24" width="56" height="32" rx="6" fill="#121215" stroke="rgba(255,255,255,0.1)" />
        <text x="326" y="44" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#A1A1AA">wa.api</text>
      </g>
      <g>
        <rect x="316" y="72" width="56" height="32" rx="6" fill="#121215" stroke="rgba(255,255,255,0.1)" />
        <text x="326" y="92" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#A1A1AA">billing</text>
      </g>
      <g>
        <rect x="316" y="120" width="56" height="32" rx="6" fill="#121215" stroke="rgba(255,255,255,0.1)" />
        <text x="326" y="140" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#A1A1AA">sheets</text>
      </g>
    </svg>
  );
}

export function DemoVisualSwitch({ variant }: { variant: DemoVisual }) {      
  switch (variant) {
    case 'landing':
      return <Landing />;
    case 'ecom':
      return <EcomVisual />;
    case 'automation':
      return <AutomationVisual />;
  }
}
