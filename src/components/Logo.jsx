// Own logo: a cobalt tile with a bold T and a tangerine "on air" dot, then the wordmark.
export function LogoMark({ size = 34 }) {
  return (
    <svg className="tt-mark" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="11" fill="currentColor" />
      <path d="M13 16h22M24 16v19" stroke="#F4F1EA" strokeWidth="6" strokeLinecap="round" fill="none" />
      <circle cx="38" cy="10" r="5" fill="#F28C28" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="tt-logo">
      <LogoMark />
      <span className="tt-logo-word">Telly<span>Studio</span></span>
    </span>
  );
}
