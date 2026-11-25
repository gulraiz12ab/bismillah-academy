import type { SVGProps } from "react";

function Base({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export const PhoneIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M5 4h4l1.500 4.500-2.200 1.600a12 12 0 0 0 5.600 5.600l1.600-2.200L20 15v4a1.500 1.500 0 0 1-1.600 1.500C10.600 20 4 13.400 3.500 5.600A1.500 1.500 0 0 1 5 4Z" />
  </Base>
);

export const WhatsAppIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M3.500 20.500 5 16a8.500 8.500 0 1 1 3.200 3.100l-4.700 1.400Z" />
    <path d="M9 8.500c-.3 3.500 3 6.800 6.500 6.500l.8-1.600-2.2-1.1-.9 1c-1.2-.5-2-1.300-2.500-2.5l1-.9-1.100-2.2L9 8.500Z" />
  </Base>
);

export const MailIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <rect x="3" y="5" width="18" height="14" rx="1" />
    <path d="m3.500 6 8.500 7 8.500-7" />
  </Base>
);

export const PinIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M12 21s7-5.800 7-11.500a7 7 0 0 0-14 0C5 15.200 12 21 12 21Z" />
    <circle cx="12" cy="9.500" r="2.400" />
  </Base>
);

export const ArrowIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </Base>
);

export const FacebookIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M14 21v-8h3l.5-3.500H14V7.600c0-1 .5-1.800 2-1.800h1.700V2.800S16.400 2.500 15 2.500c-2.8 0-4.500 1.700-4.500 4.700v2.300h-3V13h3v8" />
  </Base>
);
