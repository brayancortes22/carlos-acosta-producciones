export function FooterBackdrop2DScene() {
  return (
    <svg
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMax slice"
      className="ca-footer-bg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skyHoraAzul2d" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080D14" />
          <stop offset="52%" stopColor="#0E1928" />
          <stop offset="100%" stopColor="#16283D" />
        </linearGradient>
        <radialGradient id="tungstenHalo2d" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E09F4B" stopOpacity="0.34" />
          <stop offset="48%" stopColor="#6FAED4" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#0E1928" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="valleyMist2d" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E09F4B" stopOpacity="0" />
          <stop offset="65%" stopColor="#E09F4B" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#6FAED4" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="lakeHoraAzul2d" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#102236" />
          <stop offset="100%" stopColor="#070C14" />
        </linearGradient>
        <linearGradient id="droneBeam2d" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E09F4B" stopOpacity="0.32" />
          <stop offset="55%" stopColor="#6FAED4" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#6FAED4" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1440" height="760" fill="url(#skyHoraAzul2d)" />
      <rect y="330" width="1440" height="280" fill="url(#valleyMist2d)" />

      {/* Estrellas nocturnas sutiles */}
      <g fill="#F4EFE6" opacity="0.58">
        <circle cx="150" cy="88" r="1.4" className="ca-2d-twinkle-a" />
        <circle cx="320" cy="142" r="1.1" />
        <circle cx="535" cy="74" r="1.5" className="ca-2d-twinkle-b" />
        <circle cx="740" cy="118" r="1.2" />
        <circle cx="960" cy="64" r="1.4" className="ca-2d-twinkle-a" />
        <circle cx="1290" cy="96" r="1.3" className="ca-2d-twinkle-b" />
        <circle cx="1370" cy="168" r="1.1" />
      </g>

      {/* Luna cálida tungsteno + halo azul acero */}
      <circle cx="1272" cy="402" r="88" fill="url(#tungstenHalo2d)" />
      <circle cx="1272" cy="402" r="19" fill="#F4EFE6" opacity="0.92" />

      {/* Nubes nocturnas estilizadas en capas suaves */}
      <g className="ca-2d-cloud-a" opacity="0.18" fill="#6FAED4">
        <path d="M135 404 Q195 376 272 388 Q330 372 392 398 L360 406 Z" />
        <path d="M840 374 Q905 348 975 360 Q1038 346 1090 370 L1045 378 Z" />
      </g>
      <g className="ca-2d-cloud-b" opacity="0.13" fill="#E09F4B">
        <path d="M510 416 Q575 394 645 406 Q715 392 768 414 Z" />
      </g>

      {/* Cordilleras andinas en 3 planos con perfil de cresta tenue */}
      <path d="M0 502 Q190 422 390 472 T780 454 T1145 468 T1440 434 V760 H0 Z" fill="#0D1B2D" />
      <path d="M0 502 Q190 422 390 472 T780 454 T1145 468 T1440 434" fill="none" stroke="rgba(111,174,212,0.16)" strokeWidth="1.2" />
      <path d="M0 544 Q220 478 440 524 T860 498 T1230 520 T1440 490 V760 H0 Z" fill="#102237" />
      <path d="M0 598 Q205 544 395 584 T775 568 T1155 586 T1440 558 V760 H0 Z" fill="#142B44" />

      {/* Aves planeando sobre el valle */}
      <g className="ca-2d-birds-flight" stroke="#9EBAD1" strokeWidth="1.9" strokeLinecap="round" fill="none">
        <g transform="translate(345, 426)">
          <path d="M-11 2 Q-5 -7 0 0 Q5 -7 11 2" className="ca-2d-wing" />
        </g>
        <g transform="translate(384, 444)">
          <path d="M-8 2 Q-4 -5 0 0 Q4 -5 8 2" className="ca-2d-wing" />
        </g>
      </g>

      {/* Lago sereno + reflejos en movimiento */}
      <path d="M0 606 Q720 594 1440 606 V760 H0 Z" fill="url(#lakeHoraAzul2d)" />
      <g strokeWidth="1.8" strokeLinecap="round">
        <line x1="1125" y1="628" x2="1245" y2="628" stroke="#E09F4B" opacity="0.45" className="ca-2d-ripple-a" />
        <line x1="1095" y1="652" x2="1255" y2="652" stroke="#6FAED4" opacity="0.34" className="ca-2d-ripple-b" />
        <line x1="1145" y1="676" x2="1220" y2="676" stroke="#E09F4B" opacity="0.32" className="ca-2d-ripple-a" />
        <line x1="470" y1="664" x2="605" y2="664" stroke="#6FAED4" opacity="0.28" className="ca-2d-ripple-b" />
        <line x1="665" y1="696" x2="835" y2="696" stroke="#8EA382" opacity="0.24" className="ca-2d-ripple-a" />
      </g>

      {/* Luces cálidas del caserío en las laderas */}
      <g fill="#E09F4B" opacity="0.88">
        <circle cx="268" cy="560" r="2.2" className="ca-2d-twinkle-a" />
        <circle cx="280" cy="564" r="1.7" fill="#F4EFE6" />
        <circle cx="976" cy="563" r="2.2" className="ca-2d-twinkle-b" />
        <circle cx="990" cy="569" r="1.8" fill="#F4EFE6" />
        <circle cx="1004" cy="560" r="2.1" className="ca-2d-twinkle-a" />
      </g>

      {/* Siluetas orgánicas de pinos y colina en los bordes */}
      <g className="ca-2d-trees-left" fill="#070E18">
        <path d="M0 598 Q115 568 192 664 L0 682 Z" />
        <path d="M48 468 Q34 510 18 548 L36 544 Q22 578 12 606 L84 606 Q72 574 60 544 L78 548 Q62 508 48 468 Z" />
        <path d="M104 498 Q92 534 78 566 L94 562 Q82 592 74 614 L134 614 Q124 590 114 562 L130 566 Q116 534 104 498 Z" />
      </g>
      <g className="ca-2d-trees-right" fill="#070E18">
        <path d="M1440 584 Q1315 558 1232 666 L1440 686 Z" />
        <path d="M1386 458 Q1372 502 1354 544 L1374 540 Q1360 572 1348 602 L1422 602 Q1410 570 1398 540 L1416 544 Q1400 502 1386 458 Z" />
        <path d="M1320 502 Q1308 538 1294 570 L1310 566 Q1298 594 1288 618 L1352 618 Q1342 592 1330 566 L1346 570 Q1332 538 1320 502 Z" />
      </g>

      {/* Dron Cinema 2D protagonista con haz de luz tungsteno-acero */}
      <g className="ca-2d-drone-orbit">
        <polygon points="-12,18 12,18 76,148 -76,148" fill="url(#droneBeam2d)" />
        <path d="M-38 -2 H38 M-31 -2 V-8 M31 -2 V-8" stroke="#6FAED4" strokeWidth="2.6" strokeLinecap="round" />
        <rect x="-18" y="-6" width="36" height="12" rx="6" fill="#0B121B" stroke="#F4EFE6" strokeWidth="1.6" />
        <circle cx="0" cy="13" r="6.5" fill="#0B121B" stroke="#E09F4B" strokeWidth="1.7" />
        <circle cx="0" cy="13" r="2.4" fill="#E09F4B" />
        <ellipse cx="-31" cy="-9" rx="17" ry="2.6" fill="#F4EFE6" className="ca-2d-rotor" />
        <ellipse cx="31" cy="-9" rx="17" ry="2.6" fill="#F4EFE6" className="ca-2d-rotor" />
        <circle cx="-33" cy="1.5" r="2.2" fill="#8EA382" />
        <circle cx="33" cy="1.5" r="2.2" fill="#E09F4B" />
      </g>
    </svg>
  );
}
