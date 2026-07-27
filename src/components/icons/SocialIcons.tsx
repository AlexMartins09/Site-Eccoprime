import type { SVGProps } from "react";

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width={24} height={24} {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width={24} height={24} {...base} {...props}>
      <path d="M14 8.5h2.5V5h-2.7C11.5 5 10 6.6 10 9v2H8v3.5h2V21h3.2v-6.5h2.4L16 11H13.2V9c0-.4.3-.5.5-.5Z" />
    </svg>
  );
}

export function YoutubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width={24} height={24} {...base} {...props}>
      <rect x="2.5" y="6" width="19" height="12" rx="4" />
      <path d="M10.5 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" width={24} height={24} fill="currentColor" stroke="none" {...props}>
      <path d="M16.02 3C9.1 3 3.5 8.58 3.5 15.47c0 2.36.65 4.56 1.78 6.45L3 29l7.27-2.24a12.6 12.6 0 0 0 5.75 1.4h.01c6.93 0 12.53-5.58 12.53-12.47C28.56 8.8 22.96 3 16.02 3Zm0 22.7h-.01a10.3 10.3 0 0 1-5.23-1.43l-.37-.22-4.31 1.33 1.35-4.16-.24-.38a10.2 10.2 0 0 1-1.6-5.5c0-5.65 4.62-10.24 10.42-10.24 2.78 0 5.4 1.08 7.37 3.04a10.13 10.13 0 0 1 3.05 7.24c0 5.66-4.62 10.32-10.43 10.32Z" />
      <path d="M21.44 18.02c-.3-.15-1.79-.88-2.07-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.96 1.18-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.62-.93-2.22-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.07-.8.38-.28.3-1.05 1.02-1.05 2.5 0 1.47 1.08 2.9 1.23 3.1.15.2 2.13 3.24 5.16 4.54.72.31 1.28.5 1.72.63.72.23 1.38.2 1.9.12.58-.09 1.79-.73 2.04-1.43.25-.7.25-1.3.17-1.43-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}
