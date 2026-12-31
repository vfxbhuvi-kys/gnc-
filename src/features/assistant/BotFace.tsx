import { useId } from 'react';
import styles from './BotFace.module.css';

/** The helper's logo: a soft, see-through blob that smiles, on no background. */
export function BotFace({ size }: { size: number }) {
  // Several faces share a screen, so each needs its own gradient name.
  const fill = useId();

  return (
    <svg
      className={styles.face}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={fill} x1="0.8" y1="0" x2="0.2" y2="1">
          <stop offset="0" stopColor="#e4c4fb" />
          <stop offset="0.5" stopColor="#a271e0" />
          <stop offset="1" stopColor="#6b35b5" />
        </linearGradient>
      </defs>
      <path
        d="M25 4c11 0 20 8 20 19 0 9-5 15-12 15-3 0-4 6-10 6-5 0-6-4-10-6C7 36 3 31 3 24 3 13 13 4 25 4Z"
        fill={`url(#${fill})`}
        fillOpacity="0.94"
      />
      {/* The shine that makes it look like glass. */}
      <ellipse cx="17" cy="12" rx="8" ry="4" fill="#fff" opacity="0.28" />
      <g className={styles.eyes} fill="#fff">
        <rect x="22" y="15" width="5" height="10" rx="2.5" />
        <rect x="31" y="15" width="5" height="10" rx="2.5" />
      </g>
      <path
        d="M17 27c3 7 13 8 18 3"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
