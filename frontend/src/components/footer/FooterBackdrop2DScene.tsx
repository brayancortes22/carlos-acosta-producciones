export function FooterBackdrop2DScene() {
  return (
    <svg
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMax slice"
      className="ca-footer-bg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky2d" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#060B17" />
          <stop offset="52%" stopColor="#0A172F" />
          <stop offset="100%" stopColor="#122B50" />
        </linearGradient>
        <radialGradient id="moonGlow2d" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#0A172F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lake2d" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0D2242" />
          <stop offset="100%" stopColor="#060D1D" />
        </linearGradient>
        <linearGradient id="beam2d" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1440" height="760" fill="url(#sky2d)" />

      {/* Estrellas suaves 2D */}
      <g fill="#E0F2FE" opacity="0.68">
        <circle cx="140" cy="88" r="1.6" className="ca-2d-twinkle-a" />
        <circle cx="310" cy="140" r="1.3" />
        <circle cx="520" cy="76" r="1.8" className="ca-2d-twinkle-b" />
        <circle cx="710" cy="118" r="1.4" />
        <circle cx="940" cy="64" r="1.7" className="ca-2d-twinkle-a" />
        <circle cx="1290" cy="96" r="1.5" className="ca-2d-twinkle-b" />
        <circle cx="1370" cy="164" r="1.3" />
      </g>

      {/* Luna ilustrada + halo cálido ubicada libre bajo las columnas */}
      <circle cx="1310" cy="365" r="88" fill="url(#moonGlow2d)" />
      <circle cx="1310" cy="365" r="22" fill="#FEF3C7" opacity="0.92" />

      {/* Nubes estilizadas en desplazamiento 2D */}
      <g className="ca-2d-cloud-a" opacity="0.22" fill="#BAE6FD">
        <path d="M120 350c0-18 18-32 42-32 10-20 38-30 62-18 22-8 48 6 52 28 18 2 30 14 28 30H120z" />
        <path d="M880 315c0-14 14-24 34-24 8-16 32-24 50-14 18-6 40 5 44 22 14 2 22 12 20 24H880z" />
      </g>
      <g className="ca-2d-cloud-b" opacity="0.16" fill="#7DD3FC">
        <path d="M510 385c0-15 16-26 38-26 10-18 34-26 56-16 20-8 44 5 48 24 16 2 24 12 22 24H510z" />
      </g>

      {/* Cordilleras ilustrativas en 3 planos */}
      <path
        d="M0 495 Q180 415 360 470 T740 455 T1110 468 T1440 435 V760 H0 Z"
        fill="#0D1F3C"
      />
      <path
        d="M0 540 Q210 472 420 520 T840 495 T1220 518 T1440 488 V760 H0 Z"
        fill="#102749"
      />
      <path
        d="M0 595 Q190 540 375 582 T760 568 T1150 584 T1440 556 V760 H0 Z"
        fill="#14325B"
      />

      {/* Aves animadas 2D planeando sobre el valle */}
      <g className="ca-2d-birds-flight" stroke="#BAE6FD" strokeWidth="2.3" strokeLinecap="round" fill="none">
        <g transform="translate(360, 385)">
          <path d="M-12 2 Q-6 -8 0 0 Q6 -8 12 2" className="ca-2d-wing" />
        </g>
        <g transform="translate(402, 405)">
          <path d="M-9 2 Q-4 -6 0 0 Q4 -6 9 2" className="ca-2d-wing" />
        </g>
      </g>

      {/* Lago nocturno + ondas 2D en movimiento */}
      <path d="M0 605 Q720 592 1440 605 V760 H0 Z" fill="url(#lake2d)" />
      <g stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" opacity="0.35">
        <line x1="1105" y1="628" x2="1215" y2="628" className="ca-2d-ripple-a" />
        <line x1="1080" y1="650" x2="1235" y2="650" className="ca-2d-ripple-b" />
        <line x1="1120" y1="674" x2="1195" y2="674" className="ca-2d-ripple-a" />
        <line x1="460" y1="664" x2="590" y2="664" className="ca-2d-ripple-b" opacity="0.45" />
        <line x1="650" y1="696" x2="820" y2="696" className="ca-2d-ripple-a" opacity="0.45" />
      </g>

      {/* Casitas con luces cálidas en las colinas */}
      <g fill="#FBBF24" opacity="0.82">
        <rect x="265" y="558" width="5" height="5" rx="1" className="ca-2d-twinkle-a" />
        <rect x="275" y="562" width="4" height="4" rx="1" />
        <rect x="975" y="562" width="5" height="5" rx="1" className="ca-2d-twinkle-b" />
        <rect x="988" y="568" width="4" height="4" rx="1" />
        <rect x="1002" y="560" width="5" height="5" rx="1" className="ca-2d-twinkle-a" />
      </g>

      {/* Pinos ilustrados oscilando en los bordes izquierdo y derecho */}
      <g className="ca-2d-trees-left" fill="#071225">
        <path d="M0 595 Q110 565 185 655 L0 675 Z" />
        <polygon points="48,470 20,565 76,565" />
        <polygon points="48,505 14,598 82,598" />
        <polygon points="104,500 78,582 130,582" />
        <polygon points="104,532 72,612 136,612" />
      </g>
      <g className="ca-2d-trees-right" fill="#071225">
        <path d="M1440 580 Q1315 555 1235 660 L1440 678 Z" />
        <polygon points="1386,460 1356,558 1416,558" />
        <polygon points="1386,498 1350,594 1422,594" />
        <polygon points="1320,505 1294,588 1346,588" />
        <polygon points="1320,536 1288,615 1352,615" />
      </g>

      {/* Dron Cinema Ilustrado en 2D volando y escaneando con haz de luz */}
      <g className="ca-2d-drone-orbit">
        <polygon points="-14,18 14,18 68,145 -68,145" fill="url(#beam2d)" />
        {/* Brazos y cuerpo cartoon 2D */}
        <path d="M-38 -2 L38 -2 M-32 -2 L-32 -8 M32 -2 L32 -8" stroke="#E0F2FE" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="-20" y="-6" width="40" height="14" rx="7" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.5" />
        {/* Gimbal y lente */}
        <circle cx="0" cy="14" r="7.5" fill="#060D1A" stroke="#F8FAFC" strokeWidth="2" />
        <circle cx="0" cy="14" r="3" fill="#38BDF8" />
        {/* Hélices animadas */}
        <ellipse cx="-32" cy="-9" rx="18" ry="3.2" fill="#BAE6FD" className="ca-2d-rotor" />
        <ellipse cx="32" cy="-9" rx="18" ry="3.2" fill="#BAE6FD" className="ca-2d-rotor" />
        {/* Luces LED del dron */}
        <circle cx="-35" cy="1" r="2.8" fill="#38BDF8" />
        <circle cx="35" cy="1" r="2.8" fill="#FBBF24" />
      </g>
    </svg>
  );
}
