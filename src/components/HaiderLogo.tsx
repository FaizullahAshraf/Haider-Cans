import React from 'react';

interface HaiderLogoProps {
  variant?: 'dark' | 'light';
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const HAIDER_LOGO_SVG_STRING = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 64" fill="none">
  <rect width="64" height="64" rx="12" fill="#0F172A"/>
  <ellipse cx="32" cy="17" rx="17" ry="5.5" stroke="#38BDF8" stroke-width="2.5"/>
  <path d="M15 17V47C15 50.0376 22.6112 52.5 32 52.5C41.3888 52.5 49 50.0376 49 47V17" stroke="#F8FAFC" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M15 24.5C15 27.5376 22.6112 30 32 30C41.3888 30 49 27.5376 49 24.5" stroke="#64748B" stroke-width="1.75"/>
  <path d="M24 27V44M40 27V44M24 35.5H40" stroke="#F59E0B" stroke-width="3" stroke-linecap="square"/>
  <text x="78" y="40" fill="#0F172A" font-family="Archivo, Arial, sans-serif" font-size="26" font-weight="700" letter-spacing="-0.03em">HaiderCans</text>
</svg>`;

export function downloadHaiderLogoSvg() {
  const blob = new Blob([HAIDER_LOGO_SVG_STRING], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'haidercans-logo.svg';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const HaiderLogo: React.FC<HaiderLogoProps> = ({
  variant = 'dark',
  showWordmark = true,
  size = 'md',
}) => {
  const iconDimensions = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
  const textColor = variant === 'light' ? 'text-white' : 'text-slate-900';
  const accentTextColor = variant === 'light' ? 'text-sky-400' : 'text-sky-700';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimensions} shrink-0`}
        aria-hidden="true"
      >
        <rect
          width="64"
          height="64"
          rx="12"
          fill={variant === 'light' ? '#1E293B' : '#0F172A'}
        />
        <ellipse cx="32" cy="17" rx="17" ry="5.5" stroke="#38BDF8" strokeWidth="2.75" />
        <path
          d="M15 17V47C15 50.0376 22.6112 52.5 32 52.5C41.3888 52.5 49 50.0376 49 47V17"
          stroke="#F8FAFC"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M15 24.5C15 27.5376 22.6112 30 32 30C41.3888 30 49 27.5376 49 24.5"
          stroke="#64748B"
          strokeWidth="1.75"
        />
        <path
          d="M24 27.5V43.5M40 27.5V43.5M24 35.5H40"
          stroke="#F59E0B"
          strokeWidth="3.2"
          strokeLinecap="square"
        />
      </svg>
      {showWordmark && (
        <span className={`font-display font-bold tracking-tight ${textSize} ${textColor}`}>
          Haider<span className={accentTextColor}>Cans</span>
        </span>
      )}
    </span>
  );
};
