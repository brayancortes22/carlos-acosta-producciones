export function Scene03Delivery2D() {
  return (
    <svg
      viewBox="0 0 420 250"
      className="h-auto w-full select-none"
      role="img"
      aria-label="Ilustración 2D de entrega física en laptop e iPad con álbum final al cliente"
    >
      <defs>
        <linearGradient id="delBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#070E1E" />
          <stop offset="100%" stopColor="#12274B" />
        </linearGradient>
      </defs>

      <rect width="420" height="250" rx="18" fill="url(#delBg)" />
      {/* Mesa de presentación */}
      <rect x="0" y="196" width="420" height="54" fill="#050A14" />
      <line x1="20" y1="196" x2="400" y2="196" stroke="#38BDF8" strokeOpacity="0.28" strokeWidth="1.5" />

      {/* Computador Portátil a la izquierda (Estudio enviando) */}
      <g transform="translate(34, 78)">
        <rect x="10" y="0" width="132" height="92" rx="8" fill="#0F172A" stroke="#BAE6FD" strokeWidth="2.5" />
        <rect x="18" y="8" width="116" height="76" rx="4" fill="#071226" />
        {/* Portada de Álbum abierto en el laptop */}
        <rect x="28" y="18" width="46" height="54" rx="3" fill="#F6F1E6" />
        <rect x="76" y="18" width="46" height="54" rx="3" fill="#EDE4D2" />
        <rect x="33" y="24" width="36" height="24" rx="2" fill="#0284C7" />
        <rect x="81" y="24" width="36" height="24" rx="2" fill="#FBBF24" opacity="0.85" />
        {/* Base del portátil */}
        <path d="M0 92 H152 L162 114 H-10 Z" fill="#94A3B8" />
        <rect x="60" y="96" width="32" height="4" rx="2" fill="#475569" />
      </g>

      {/* Arco de transferencia / envío al iPad */}
      <path
        d="M174 106 Q230 56 286 106"
        fill="none"
        stroke="#38BDF8"
        strokeOpacity="0.45"
        strokeWidth="2"
        strokeDasharray="5 5"
      />

      {/* Paquete de fotos y videos viajando */}
      <g transform="translate(152, 92)">
        <g className="ca-story-packet">
          <rect width="38" height="28" rx="5" fill="#F8FAFC" stroke="#38BDF8" strokeWidth="2" />
          <rect x="5" y="5" width="28" height="14" rx="2" fill="#0284C7" />
          <circle cx="29" cy="24" r="7" fill="#10B981" />
          <path d="M26 24 l2 2 l4 -4" stroke="#FFFFFF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </g>
      </g>

      {/* iPad del Cliente a la derecha mostrando Álbum Entregado */}
      <g transform="translate(274, 54)">
        <rect x="0" y="0" width="112" height="142" rx="14" fill="#1E293B" stroke="#E0F2FE" strokeWidth="2.5" />
        <rect x="8" y="10" width="96" height="122" rx="8" fill="#F6F1E6" />
        <rect x="16" y="18" width="80" height="44" rx="4" fill="#0C2244" />
        <circle cx="36" cy="34" r="8" fill="#FBBF24" />
        <path d="M16 54 L42 36 L66 48 L96 34 V62 H16 Z" fill="#38BDF8" opacity="0.7" />
        <rect x="16" y="70" width="58" height="5" rx="2" fill="#1E293B" />
        <rect x="16" y="80" width="80" height="4" rx="2" fill="#94A3B8" />
        <rect x="16" y="88" width="64" height="4" rx="2" fill="#94A3B8" />

        {/* Sello "¡Entregado!" animando */}
        <g transform="translate(16, 102)">
          <g className="ca-story-done-badge">
            <rect width="80" height="22" rx="11" fill="#0A1222" />
            <circle cx="14" cy="11" r="6" fill="#10B981" />
            <path d="M11 11 l2 2 l4 -4" stroke="#FFFFFF" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            <text x="25" y="14" fill="#F8FAFC" fontSize="8" fontWeight="bold" fontFamily="sans-serif">
              LISTO 100%
            </text>
          </g>
        </g>
      </g>
    </svg>
  );
}
