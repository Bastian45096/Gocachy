interface KitsuneErrorIconProps {
  size?: number;
}

export default function KitsuneErrorIcon({ size = 24 }: KitsuneErrorIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0 }}
      aria-hidden="true"
    >
      {/* Oreja izquierda */}
      <path d="M6 14 L4 4 L12 9 Z" fill="#FF6B6B" />
      <path d="M6.5 12.5 L5.5 6 L11 9.5 Z" fill="#1a0a0a" />
      {/* Oreja derecha */}
      <path d="M26 14 L28 4 L20 9 Z" fill="#FF6B6B" />
      <path d="M25.5 12.5 L26.5 6 L21 9.5 Z" fill="#1a0a0a" />
      {/* Cara */}
      <ellipse cx="16" cy="19" rx="10" ry="9" fill="#FF6B6B" />
      <ellipse cx="16" cy="23" rx="6" ry="4.5" fill="#FFF5F5" />
      {/* Ojos entrecerrados */}
      <path d="M10 17 Q12 15.5 14 17" stroke="#1a0a0a" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M18 17 Q20 15.5 22 17" stroke="#1a0a0a" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* Cejas fruncidas */}
      <line x1="9" y1="14.5" x2="14" y2="15.5" stroke="#1a0a0a" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="23" y1="14.5" x2="18" y2="15.5" stroke="#1a0a0a" strokeWidth="1.2" strokeLinecap="round" />
      {/* Nariz */}
      <ellipse cx="16" cy="20.5" rx="1.5" ry="1.2" fill="#1a0a0a" />
      {/* Boca fruncida */}
      <path d="M13.5 23.5 Q16 22 18.5 23.5" stroke="#1a0a0a" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      {/* Marking frente */}
      <path d="M14 11 L16 9 L18 11" stroke="#FFF5F5" strokeWidth="1" strokeLinecap="round" fill="none" />
      {/* Bigotes */}
      <line x1="5" y1="20" x2="9" y2="21" stroke="#FFF5F5" strokeWidth=".6" strokeLinecap="round" />
      <line x1="5" y1="22" x2="9" y2="22" stroke="#FFF5F5" strokeWidth=".6" strokeLinecap="round" />
      <line x1="27" y1="20" x2="23" y2="21" stroke="#FFF5F5" strokeWidth=".6" strokeLinecap="round" />
      <line x1="27" y1="22" x2="23" y2="22" stroke="#FFF5F5" strokeWidth=".6" strokeLinecap="round" />
      {/* Marking mejillas */}
      <ellipse cx="9" cy="21" rx="2" ry="1.2" fill="#FFF5F5" opacity=".5" />
      <ellipse cx="23" cy="21" rx="2" ry="1.2" fill="#FFF5F5" opacity=".5" />
    </svg>
  );
}