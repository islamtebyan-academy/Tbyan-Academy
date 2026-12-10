import React from 'react';

export function QuillPenSvg({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
      <line x1="16" y1="8" x2="2" y2="22" />
      <line x1="17.5" y1="15" x2="9" y2="15" />
    </svg>
  );
}

export function CalendarCheckSvg({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 9.5 12 4.5l10 5-10 5-10-5Z" />
      <path d="M6 12v4.5c0 1.5 2.7 3 6 3s6-1.5 6-3V12" />
      <path d="M22 9.5v5.5" />
    </svg>
  );
}

export function ManuscriptOpenSvg({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 6.5C10.5 5 8.2 4.5 5.5 4.5H3v13h2.5c2.7 0 5 .6 6.5 2 1.5-1.4 3.8-2 6.5-2H21v-13h-2.5c-2.7 0-5 .5-6.5 2Z" />
      <path d="M12 6.5v13" />
    </svg>
  );
}
