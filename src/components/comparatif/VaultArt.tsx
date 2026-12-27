/** Illustration animée du coffre (SVG décoratif). */
export function VaultArt() {
  return (
    <div className="vault-visual reveal">
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <defs>
          <radialGradient id="cm-vd1" cx="38%" cy="32%" r="80%">
            <stop offset="0" stopColor="#3a2f6e" />
            <stop offset=".55" stopColor="#1b1440" />
            <stop offset="1" stopColor="#0d0a22" />
          </radialGradient>
          <linearGradient id="cm-vd2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4c3f8f" />
            <stop offset="1" stopColor="#161033" />
          </linearGradient>
          <filter id="cm-vglow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle cx="200" cy="200" r="182" fill="url(#cm-vd1)" stroke="#4c3a9e" strokeWidth="2" />
        <circle cx="200" cy="200" r="160" fill="none" stroke="#2c2260" strokeWidth="14" />
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 200 200"
            to="360 200 200"
            dur="60s"
            repeatCount="indefinite"
          />
          <circle
            cx="200"
            cy="200"
            r="146"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2"
            strokeDasharray="4 14 22 10"
            opacity=".85"
            filter="url(#cm-vglow)"
          />
          <g stroke="#22d3ee" strokeWidth="2" opacity=".6">
            <path d="M200 42v14M200 344v14M42 200h14M344 200h14M88 88l10 10M302 302l10 10M312 88l-10 10M98 302l-10 10" />
          </g>
        </g>
        <circle cx="200" cy="200" r="118" fill="url(#cm-vd2)" stroke="#5b4bb0" strokeWidth="2.5" />
        <g fill="#0d0a22" stroke="#6d5bd0" strokeWidth="1.5">
          <circle cx="200" cy="96" r="8" />
          <circle cx="200" cy="304" r="8" />
          <circle cx="96" cy="200" r="8" />
          <circle cx="304" cy="200" r="8" />
          <circle cx="127" cy="127" r="8" />
          <circle cx="273" cy="127" r="8" />
          <circle cx="127" cy="273" r="8" />
          <circle cx="273" cy="273" r="8" />
        </g>
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="360 200 200"
            to="0 200 200"
            dur="90s"
            repeatCount="indefinite"
          />
          <circle
            cx="200"
            cy="200"
            r="84"
            fill="none"
            stroke="#a78bfa"
            strokeWidth="1.5"
            strokeDasharray="2 8"
            opacity=".7"
          />
        </g>
        <circle cx="200" cy="200" r="64" fill="#120d2e" stroke="#7c5cff" strokeWidth="2.5" />
        <g stroke="#8b7ae0" strokeWidth="5" strokeLinecap="round">
          <path d="M200 152v22M200 226v22M152 200h22M226 200h22" />
        </g>
        <circle cx="200" cy="192" r="14" fill="#f5b83d" filter="url(#cm-vglow)">
          <animate attributeName="opacity" values="1;.55;1" dur="3.2s" repeatCount="indefinite" />
        </circle>
        <path d="M193 200h14l4 26h-22Z" fill="#f5b83d" filter="url(#cm-vglow)" />
      </svg>
      <div className="vspecs">
        <span>AES-256-GCM</span>
        <span>ARGON2ID KDF</span>
        <span>EXIF : GPS EXCLU</span>
        <span>JAMAIS EN CLAIR</span>
      </div>
    </div>
  );
}
