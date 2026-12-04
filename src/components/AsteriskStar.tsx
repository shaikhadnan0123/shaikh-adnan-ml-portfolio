import React from 'react';

interface AsteriskStarProps {
  size?: number;
  color?: string;
  speed?: number;
  className?: string;
}

const SPOKE_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export const AsteriskStar: React.FC<AsteriskStarProps> = ({
  size = 36,
  color = 'var(--green-lime)',
  speed = 12,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`asterisk-star ${className}`}
      style={{
        color,
        transformOrigin: 'center',
        animation: `asterisk-spin ${speed}s linear infinite`,
      }}
    >
      {SPOKE_ANGLES.map((angle) => (
        <line
          key={angle}
          x1="50"
          y1="50"
          x2="50"
          y2="11"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
    </svg>
  );
};
