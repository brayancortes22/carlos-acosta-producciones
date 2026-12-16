export interface FooterDrone2DProps {
  visible: boolean;
}

export function FooterDrone2D({ visible }: FooterDrone2DProps) {
  return (
    <div
      aria-hidden="true"
      className={`ca-footer-drone-track ${visible ? 'is-active' : ''}`}
    >
      <svg
        viewBox="0 0 1200 76"
        fill="none"
        className="h-full w-full overflow-visible"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d="M28 52 C 290 18, 620 66, 1172 24"
          stroke="rgba(111, 174, 212, 0.28)"
          strokeWidth="1.25"
          strokeDasharray="4 6"
        />

        <g className="ca-footer-drone-craft">
          {/* Brazos y chasis minimalista de dron en acero/obsidiana con acento ámbar */}
          <path d="M-24 0 H24 M-18 -2 V4 M18 -2 V4" stroke="#6FAED4" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="-32" y1="-5" x2="-8" y2="-5" stroke="#E09F4B" strokeWidth="2" strokeLinecap="round" className="ca-footer-rotor-l" />
          <line x1="8" y1="-5" x2="32" y2="-5" stroke="#E09F4B" strokeWidth="2" strokeLinecap="round" className="ca-footer-rotor-r" />
          <rect x="-11" y="-2" width="22" height="7" rx="3" fill="#0B121B" stroke="#F4EFE6" strokeWidth="1.2" />
          <circle cx="0" cy="8" r="3.6" fill="#131C28" stroke="#E09F4B" strokeWidth="1.3" />
          <circle cx="0" cy="8" r="1.3" fill="#E09F4B" />
          <circle cx="-18" cy="4" r="1.4" fill="#8EA382" />
          <circle cx="18" cy="4" r="1.4" fill="#E09F4B" />
        </g>
      </svg>
    </div>
  );
}
