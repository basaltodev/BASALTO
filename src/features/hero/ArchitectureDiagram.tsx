export function ArchitectureDiagram() {
  return (
    <div className="relative rounded-2xl border border-border bg-surface/50 p-1.5 backdrop-blur-sm">
      <div className="flex items-center gap-1.5 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#27272A]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#27272A]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#27272A]" />
        <span className="ml-3 font-mono text-[10.5px] text-muted truncate">
          ~/basalto · system.architecture
        </span>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-border bg-[#0B0B0E]">
        <svg
          viewBox="0 0 560 440"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Diagrama abstracto de arquitectura de sistema con nodos y conexiones"
          className="w-full h-auto block"
        >
          <defs>
            <pattern
              id="dots"
              x="0"
              y="0"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.06)" />
            </pattern>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(59,130,246,0)" />
              <stop offset="50%" stopColor="rgba(59,130,246,0.7)" />
              <stop offset="100%" stopColor="rgba(59,130,246,0)" />
            </linearGradient>
          </defs>
          <rect width="560" height="440" fill="url(#dots)" />

          <path d="M120 110 Q 240 110 240 200" stroke="rgba(59,130,246,0.35)" strokeWidth="1.2" fill="none" />
          <path d="M440 110 Q 320 110 320 200" stroke="rgba(59,130,246,0.35)" strokeWidth="1.2" fill="none" />
          <path d="M240 260 L 240 330" stroke="rgba(59,130,246,0.35)" strokeWidth="1.2" fill="none" />
          <path d="M320 260 L 320 330" stroke="rgba(59,130,246,0.35)" strokeWidth="1.2" fill="none" />
          <path d="M120 110 L 440 110" stroke="url(#lineGrad)" strokeWidth="1" />

          <g>
            <rect x="60" y="80" width="120" height="60" rx="10" fill="#121215" stroke="rgba(255,255,255,0.1)" />
            <circle cx="82" cy="110" r="3.5" fill="#3B82F6" />
            <text x="94" y="114" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#FAFAFA">client</text>
            <text x="94" y="128" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#71717A">next.js</text>
          </g>

          <g>
            <rect x="380" y="80" width="120" height="60" rx="10" fill="#121215" stroke="rgba(255,255,255,0.1)" />
            <circle cx="402" cy="110" r="3.5" fill="#3B82F6" />
            <text x="414" y="114" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#FAFAFA">gateway</text>
            <text x="414" y="128" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#71717A">node · auth</text>
          </g>

          <g>
            <rect x="190" y="180" width="180" height="80" rx="12" fill="#121215" stroke="rgba(59,130,246,0.4)" strokeWidth="1.2" />
            <circle cx="216" cy="220" r="4" fill="#3B82F6" />
            <circle cx="216" cy="220" r="10" fill="rgba(59,130,246,0.2)" className="pulse-dot" />
            <text x="228" y="216" fontFamily="JetBrains Mono, monospace" fontSize="11.5" fill="#FAFAFA">core.api</text>
            <text x="228" y="232" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#71717A">typescript · service</text>
            <rect x="228" y="240" width="42" height="12" rx="4" fill="rgba(16,185,129,0.12)" stroke="rgba(16,185,129,0.35)" />
            <text x="234" y="249" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#10B981">secure</text>
          </g>

          <g>
            <rect x="180" y="330" width="120" height="60" rx="10" fill="#121215" stroke="rgba(255,255,255,0.1)" />
            <circle cx="202" cy="360" r="3.5" fill="#10B981" />
            <text x="214" y="364" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#FAFAFA">postgres</text>
            <text x="214" y="378" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#71717A">encrypted</text>
          </g>

          <g>
            <rect x="320" y="330" width="120" height="60" rx="10" fill="#121215" stroke="rgba(255,255,255,0.1)" />
            <circle cx="342" cy="360" r="3.5" fill="#3B82F6" className="pulse-dot d1" />
            <text x="354" y="364" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#FAFAFA">redis</text>
            <text x="354" y="378" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#71717A">cache · queue</text>
          </g>

          <text x="20" y="24" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#52525B">
            FIG. 01 — request flow
          </text>
        </svg>
      </div>
    </div>
  );
}
