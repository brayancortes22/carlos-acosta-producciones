export function Scene01Capture2D() {
  return (
    <svg
      viewBox="0 0 420 250"
      className="h-auto w-full select-none"
      role="img"
      aria-label="Ilustración 2D de Carlos filmando y tomando fotos con cámara y dron"
    >
      <defs>
        <linearGradient id="capBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#071124" />
          <stop offset="100%" stopColor="#0E2244" />
        </linearGradient>
        <linearGradient id="capBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="420" height="250" rx="18" fill="url(#capBg)" />
      <path d="M0 198 Q95 162 195 186 T420 170 V250 H0 Z" fill="#102749" />
      <path d="M0 215 Q160 194 420 218 V250 H0 Z" fill="#081224" />

      {/* Personaje 2D operador de cámara con gimbal */}
      <g transform="translate(64, 108)">
        <circle cx="24" cy="14" r="14" fill="#F1C29B" />
        <path d="M12 10 Q24 -4 36 10 Q32 4 24 4 Q16 4 12 10Z" fill="#0F172A" />
        <rect x="8" y="30" width="32" height="58" rx="12" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
        <rect x="16" y="32" width="16" height="44" rx="5" fill="#F8FAFC" opacity="0.9" />
        <path d="M36 42 L68 38" stroke="#F1C29B" strokeWidth="7" strokeLinecap="round" />
        {/* Cámara Cinema 2D en estabilizador */}
        <rect x="64" y="20" width="32" height="22" rx="4" fill="#0A1324" stroke="#E0F2FE" strokeWidth="2" />
        <rect x="96" y="24" width="10" height="14" rx="2" fill="#38BDF8" />
        <circle cx="80" cy="31" r="6" fill="#070D1A" stroke="#FBBF24" strokeWidth="1.5" />
        <circle cx="80" cy="31" r="6" fill="#FFFFFF" className="ca-story-flash" />
        <path d="M74 42 L74 62 M68 58 L80 58" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Dron 2D tomando planos aéreos */}
      <g className="ca-story-drone-hover">
        <polygon points="-10,16 10,16 42,88 -42,88" fill="url(#capBeam)" />
        <path d="M-28 0 L28 0" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" />
        <rect x="-15" y="-4" width="30" height="11" rx="5" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
        <circle cx="0" cy="11" r="5.5" fill="#070D1A" stroke="#F8FAFC" strokeWidth="1.8" />
        <ellipse cx="-24" cy="-6" rx="14" ry="2.6" fill="#BAE6FD" className="ca-story-rotor" />
        <ellipse cx="24" cy="-6" rx="14" ry="2.6" fill="#BAE6FD" className="ca-story-rotor" />
      </g>

      {/* Fotos emergiendo "pra-pra!" */}
      <g transform="translate(205, 86)">
        <g className="ca-story-photo-a">
          <rect width="106" height="82" rx="6" fill="#F8FAFC" />
          <rect x="6" y="6" width="94" height="58" rx="3" fill="#0C2244" />
          <path d="M6 52 L32 32 L54 46 L78 24 L100 50 V64 H6 Z" fill="#38BDF8" opacity="0.65" />
          <circle cx="26" cy="22" r="6" fill="#FBBF24" />
          <rect x="6" y="70" width="52" height="5" rx="2" fill="#94A3B8" />
        </g>
      </g>

      <g transform="translate(268, 128)">
        <g className="ca-story-photo-b">
          <rect width="110" height="86" rx="6" fill="#FFFFFF" />
          <rect x="6" y="6" width="98" height="60" rx="3" fill="#132B52" />
          <circle cx="55" cy="36" r="16" fill="#FBBF24" opacity="0.88" />
          <path d="M6 54 Q52 40 104 54 V66 H6 Z" fill="#0B1930" />
          <rect x="6" y="72" width="66" height="5" rx="2" fill="#0284C7" />
        </g>
      </g>
    </svg>
  );
}
