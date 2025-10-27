import * as React from 'react';

export function NaijaLangLogo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 10V4a2 2 0 0 1 2-2h8.5L20 7.5V20a2 2 0 0 1-2 2h-4" />
      <polyline points="14 2 14 8 20 8" />
      <path d="M8 14v6" />
      <path d="M6 14v6" />
      <path d="M10 20h.01" />
      <path d="M10 17h.01" />
    </svg>
  );
}
