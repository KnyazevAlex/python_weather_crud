import { useId } from 'react';
import type { WeatherCondition } from '../data/weatherData';

interface IconProps {
  className?: string;
}

export function PartlyCloudyIcon({ className }: IconProps) {
  const id = useId();
  return (
    <svg
      className={className}
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${id}-sun`} cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFE96A" />
          <stop offset="55%" stopColor="#FFC226" />
          <stop offset="100%" stopColor="#F5930A" />
        </radialGradient>
        <linearGradient id={`${id}-ray`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE45E" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={`${id}-cloud`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#EFF4FF" />
          <stop offset="100%" stopColor="#C9D8F5" />
        </linearGradient>
        <filter id={`${id}-shadow`} x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#1E3A8A" floodOpacity="0.24" />
        </filter>
      </defs>

      {/* Sun rays */}
      <g stroke={`url(#${id}-ray)`} strokeWidth="6" strokeLinecap="round">
        <line x1="42" y1="8" x2="42" y2="16" />
        <line x1="17" y1="18" x2="23" y2="24" />
        <line x1="7" y1="42" x2="15" y2="42" />
        <line x1="17" y1="66" x2="23" y2="60" />
        <line x1="67" y1="18" x2="61" y2="24" />
      </g>

      {/* Sun body */}
      <circle cx="42" cy="42" r="21" fill={`url(#${id}-sun)`} />

      {/* Puffy 3D Cloud */}
      <g filter={`url(#${id}-shadow)`}>
        <path
          d="M36 84h51c12.15 0 22-9.85 22-22 0-11.08-8.2-20.25-18.87-21.77C87.3 27.6 76.02 18 62.5 18c-13.94 0-25.56 9.95-28.14 23.15C24.53 42.34 17 50.72 17 61c0 12.7 10.3 23 19 23Z"
          fill={`url(#${id}-cloud)`}
        />
      </g>
      <path
        d="M42 74h44c8 0 14-5 15-12-3 8-10 15-20 15H39c-9 0-15-5-16-12 2 6 9 9 19 9Z"
        fill="#B9CDF0"
        fillOpacity="0.45"
      />
    </svg>
  );
}

export function SunnyIcon({ className }: IconProps) {
  const id = useId();
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${id}-sun`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFF078" />
          <stop offset="60%" stopColor="#FFC82C" />
          <stop offset="100%" stopColor="#F5930A" />
        </radialGradient>
      </defs>
      <g stroke="#FBBF24" strokeWidth="4" strokeLinecap="round">
        <line x1="32" y1="6" x2="32" y2="12" />
        <line x1="32" y1="52" x2="32" y2="58" />
        <line x1="6" y1="32" x2="12" y2="32" />
        <line x1="52" y1="32" x2="58" y2="32" />
        <line x1="13.6" y1="13.6" x2="17.8" y2="17.8" />
        <line x1="46.2" y1="46.2" x2="50.4" y2="50.4" />
        <line x1="50.4" y1="13.6" x2="46.2" y2="17.8" />
        <line x1="17.8" y1="46.2" x2="13.6" y2="50.4" />
      </g>
      <circle cx="32" cy="32" r="14" fill={`url(#${id}-sun)`} />
    </svg>
  );
}

export function CloudyIcon({ className }: IconProps) {
  const id = useId();
  return (
    <svg
      className={className}
      viewBox="0 0 64 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-cloud`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#EBF2FF" />
          <stop offset="100%" stopColor="#C3D3F0" />
        </linearGradient>
      </defs>
      <path
        d="M17 44h31c7.18 0 13-5.82 13-13 0-6.56-4.86-11.98-11.17-12.87C48.14 10.67 41.48 5 33.5 5 25.25 5 18.37 10.89 16.84 18.7 11.02 19.4 6.5 24.36 6.5 30.4c0 7.51 5.04 13.6 10.5 13.6Z"
        fill={`url(#${id}-cloud)`}
      />
    </svg>
  );
}

export function RainyIcon({ className }: IconProps) {
  const id = useId();
  return (
    <svg
      className={className}
      viewBox="0 0 64 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-cloud`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#E4ECFC" />
          <stop offset="100%" stopColor="#B8CBF0" />
        </linearGradient>
      </defs>
      <path
        d="M17 38h31c6.63 0 12-5.37 12-12 0-6.05-4.48-11.06-10.31-11.88C48.14 7.25 41.99 2 34.6 2 26.98 2 20.63 7.43 19.22 14.65 13.85 15.3 9.7 19.88 9.7 25.45c0 6.93 3.26 12.55 7.3 12.55Z"
        fill={`url(#${id}-cloud)`}
      />
      <g stroke="#7CB8FF" strokeWidth="3.2" strokeLinecap="round">
        <line x1="21" y1="45" x2="18.5" y2="52" />
        <line x1="31" y1="46" x2="28.5" y2="54" />
        <line x1="41" y1="45" x2="38.5" y2="52" />
      </g>
    </svg>
  );
}

export function MoonIcon({ className }: IconProps) {
  const id = useId();
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-moon`} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#E9D5FF" />
          <stop offset="55%" stopColor="#C4B5FD" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <path
        d="M44.5 39.5c-11.05 0-20-8.95-20-20 0-3.36.83-6.52 2.29-9.3C17.2 12.35 10 20.92 10 31.18 10 43.05 19.62 52.67 31.49 52.67c10.26 0 18.83-7.2 20.98-16.79a19.9 19.9 0 0 1-7.97 3.62Z"
        fill={`url(#${id}-moon)`}
      />
    </svg>
  );
}

export function ConditionIcon({
  condition,
  className,
}: {
  condition: WeatherCondition;
  className?: string;
}) {
  switch (condition) {
    case 'sunny':
      return <SunnyIcon className={className} />;
    case 'cloudy':
      return <CloudyIcon className={className} />;
    case 'rainy':
      return <RainyIcon className={className} />;
    case 'night':
      return <MoonIcon className={className} />;
    case 'partly-cloudy':
    default:
      return <PartlyCloudyIcon className={className} />;
  }
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <line x1="20" y1="20" x2="16.2" y2="16.2" />
    </svg>
  );
}

export function GearIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  );
}

export function HumidityIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.6C12 2.6 5.5 10.1 5.5 14.8a6.5 6.5 0 0 0 13 0C18.5 10.1 12 2.6 12 2.6Zm-1.2 14.9a3.2 3.2 0 0 1-2.3-2.8c0-.35.28-.63.63-.63s.62.27.64.61a1.95 1.95 0 0 0 1.4 1.6c.33.1.52.45.42.78a.63.63 0 0 1-.79.44Z" />
    </svg>
  );
}

export function WindIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 8h11a2.5 2.5 0 1 0-2.5-2.5" />
      <path d="M3 12h15a2.5 2.5 0 1 1-2.5 2.5" />
      <path d="M3 16h7a2 2 0 1 1-2 2" />
    </svg>
  );
}

export function SunriseIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v3" />
      <path d="M5.6 7.6 7.7 9.7" />
      <path d="M18.4 7.6 16.3 9.7" />
      <path d="M3 17h18" />
      <path d="M6.5 17a5.5 5.5 0 0 1 11 0" fill="currentColor" fillOpacity="0.85" stroke="none" />
      <path d="M6 20h12" strokeOpacity="0.7" />
    </svg>
  );
}

export function SunsetIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FDBA4D"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 4v3" />
      <path d="M5.6 8.2 7.7 10.3" />
      <path d="M18.4 8.2 16.3 10.3" />
      <path d="M3 17h18" />
      <path d="M6.5 17a5.5 5.5 0 0 1 11 0" fill="#F59E0B" stroke="none" />
      <path d="M6 20h12" stroke="#FDBA4D" strokeOpacity="0.65" />
    </svg>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15.5 14" />
    </svg>
  );
}

export function CalendarIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <line x1="8" y1="3" x2="8" y2="7" />
      <line x1="16" y1="3" x2="16" y2="7" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <rect x="7" y="13.5" width="2.2" height="2.2" rx="0.5" fill="currentColor" stroke="none" />
      <rect x="11" y="13.5" width="2.2" height="2.2" rx="0.5" fill="currentColor" stroke="none" />
      <rect x="15" y="13.5" width="2.2" height="2.2" rx="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="4" y1="12" x2="19" y2="12" />
      <polyline points="13 6 19 12 13 18" />
    </svg>
  );
}
