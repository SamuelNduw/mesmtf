import React from 'react';

export default function ProgressRing({ radius = 36, stroke = 6, progress = 0.65 }) {
  const normalizedRadius = radius - stroke * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;
  const dash = circumference * Math.max(0, Math.min(1, progress));
  return (
    <div className="inline-block">
      <svg height={radius * 2} width={radius * 2}>
        <circle stroke="rgba(2,6,23,0.08)" fill="transparent" strokeWidth={stroke} r={normalizedRadius} cx={radius} cy={radius} />
        <circle stroke="#6366F1" fill="transparent" strokeWidth={stroke} strokeLinecap="round" r={normalizedRadius} cx={radius} cy={radius}
          strokeDasharray={circumference} strokeDashoffset={circumference - dash} style={{ transition: 'stroke-dashoffset 0.8s ease-out' }} />
      </svg>
    </div>
  );
}
