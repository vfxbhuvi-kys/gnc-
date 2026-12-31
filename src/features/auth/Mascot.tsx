import styles from './Mascot.module.css';

/** The college robot above the sign-in form. Decorative only. */
export function Mascot() {
  return (
    <svg className={styles.mascot} viewBox="0 0 320 200" aria-hidden="true">
      {/* A coin, a prism and a paper plane floating around */}
      <g className={styles.float}>
        <circle cx="52" cy="52" r="22" fill="#f7b955" />
        <circle cx="52" cy="52" r="14" fill="#ffd98e" />
        <path d="m52 43 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#d9822b" />
        <ellipse cx="270" cy="78" rx="34" ry="14" fill="#f49ac1" />
        <path d="m272 20 24 46-26 10z" fill="#6a5be0" />
        <path d="m272 20-2 56-22-12z" fill="#ffffff" />
        <path d="m24 168 46-62 6 56z" fill="#d9d4ff" />
        <path d="m70 106 30 54-24 2z" fill="#8f83ec" />
      </g>

      {/* Body and waving arms */}
      <path
        d="M112 146q-30-2-36-26M208 146q30 4 40-18"
        fill="none"
        stroke="#57c7c2"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path d="M122 200q0-42 38-42t38 42z" fill="#ffffff" />
      <circle cx="160" cy="184" r="8" fill="#f7b955" />

      {/* Head, face and graduation cap */}
      <rect x="102" y="48" width="116" height="108" rx="34" fill="#ffffff" />
      <rect x="118" y="70" width="84" height="66" rx="24" fill="#2b2352" />
      <rect x="138" y="92" width="10" height="18" rx="5" fill="#ffc857" />
      <rect x="172" y="92" width="10" height="18" rx="5" fill="#ffc857" />
      <path d="M150 118q10 8 20 0" fill="none" stroke="#ffc857" strokeWidth="4" />
      <path d="m160 16 62 24-62 24-62-24z" fill="#7a45c4" />
      <path d="M130 52v10q30 14 60 0V52l-30 12z" fill="#6b35b5" />
      <path d="M212 42v30" stroke="#f7b955" strokeWidth="4" />
      <circle cx="212" cy="76" r="6" fill="#f7b955" />
    </svg>
  );
}
