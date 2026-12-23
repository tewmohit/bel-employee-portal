import { memo } from "react";

function CakeIcon({ size = 56 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path d="M32 6c-4 4-4 8 0 8s4-4 0-8z" fill="#FFB020" />
      <rect x="30" y="12" width="4" height="8" rx="2" fill="#3b2a6b" />
      <path d="M10 30c0-6 5-10 11-10h22c6 0 11 4 11 10v4H10v-4z" fill="#FF6B6B" stroke="#3b2a6b" strokeWidth="2" />
      <rect x="8" y="34" width="48" height="12" rx="3" fill="#FFD166" stroke="#3b2a6b" strokeWidth="2" />
      <rect x="6" y="46" width="52" height="12" rx="3" fill="#FF9F43" stroke="#3b2a6b" strokeWidth="2" />
    </svg>
  );
}

export default memo(CakeIcon);
