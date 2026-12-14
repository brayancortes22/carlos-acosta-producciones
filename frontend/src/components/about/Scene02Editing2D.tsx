export function Scene02Editing2D() {
  return (
    <svg
      viewBox="0 0 420 250"
      className="h-auto w-full select-none"
      role="img"
      aria-label="Ilustración 2D de edición con ajuste de color y recorte de video en línea de tiempo"
    >
      <defs>
        <linearGradient id="edBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#070D1A" />
          <stop offset="100%" stopColor="#10213F" />
        </linearGradient>
      </defs>

      <rect width="420" height="250" rx="18" fill="url(#edBg)" />

      {/* Marco del monitor de edición */}
      <rect x="26" y="20" width="368" height="202" rx="12" fill="#0B1528" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="2" />
      <rect x="38" y="32" width="344" height="178" rx="6" fill="#050A14" />

      {/* Pantalla 1: Vista previa de foto animando subida y bajada de color */}
      <g transform="translate(50, 44)">
        <rect width="186" height="96" rx="6" fill="#112A4E" />
        <g className="ca-story-grade-preview">
          <rect width="186" height="96" rx="6" fill="#0E3460" />
          <circle cx="144" cy="28" r="18" fill="#FBBF24" />
          <path d="M0 72 L46 42 L94 64 L142 36 L186 68 V96 H0 Z" fill="#0EA5E9" />
          <path d="M0 82 Q93 66 186 80 V96 H0 Z" fill="#071934" />
        </g>
        <rect x="8" y="8" width="64" height="14" rx="4" fill="#070D1A" opacity="0.82" />
        <text x="14" y="18" fill="#38BDF8" fontSize="8" fontWeight="bold" fontFamily="monospace">
          COLOR PRO
        </text>
      </g>

      {/* Panel derecho: Sliders animados de Saturación & Luz (+Color / -Color) */}
      <g transform="translate(248, 46)">
        <rect width="122" height="94" rx="6" fill="#0C1930" stroke="#1E3A5F" strokeWidth="1.2" />
        <text x="12" y="22" fill="#94A3B8" fontSize="8" fontFamily="monospace">
          SATURACIÓN +/-
        </text>
        <rect x="12" y="30" width="96" height="6" rx="3" fill="#1E293B" />
        <rect x="12" y="30" width="96" height="6" rx="3" fill="#38BDF8" opacity="0.35" />
        <circle cx="24" cy="33" r="6" fill="#38BDF8" className="ca-story-slider-knob" />

        <text x="12" y="56" fill="#94A3B8" fontSize="8" fontFamily="monospace">
          CALIDEZ CINE
        </text>
        <rect x="12" y="64" width="96" height="6" rx="3" fill="#1E293B" />
        <circle cx="32" cy="67" r="6" fill="#FBBF24" className="ca-story-slider-knob" style={{ animationDirection: 'reverse' }} />
      </g>

      {/* Línea de tiempo abajo con recorte animado */}
      <g transform="translate(50, 152)">
        <rect width="320" height="46" rx="6" fill="#091324" stroke="#1E3A5F" />
        <rect x="10" y="12" width="118" height="14" rx="4" fill="#38BDF8" />
        <rect x="132" y="12" width="84" height="14" rx="4" fill="#FBBF24" className="ca-story-clip-shift" />
        <rect x="220" y="12" width="82" height="14" rx="4" fill="#10B981" className="ca-story-clip-shift" />
        <rect x="10" y="30" width="210" height="8" rx="3" fill="#1E3A5F" />

        {/* Cuchilla de recorte (trim) bajando sobre el clip */}
        <g transform="translate(128, 2)">
          <g className="ca-story-blade">
            <line x1="0" y1="0" x2="0" y2="34" stroke="#F43F5E" strokeWidth="2" />
            <polygon points="-5,0 5,0 0,7" fill="#F43F5E" />
          </g>
        </g>
      </g>
    </svg>
  );
}
