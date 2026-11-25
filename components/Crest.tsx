/** Placeholder crest. Replace with the official logo when it is available. */
export default function Crest({ size = 48 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size * 1.14}
      viewBox="0 0 56 64"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M2 3h52v33c0 13.5-11 21.5-26 26C13 57.500 2 49.500 2 36V3Z" fill="#0d1a33" />
      <path
        d="M6 7h44v29c0 11-9 17.800-22 22C15 53.800 6 47 6 36V7Z"
        fill="none"
        stroke="#c9a45c"
        strokeWidth="1.4"
      />
      <path
        d="m28 12 2.100 5.100 5.500.400-4.200 3.600 1.300 5.400L28 23.600l-4.700 2.900 1.300-5.400-4.200-3.600 5.500-.400L28 12Z"
        fill="#c9a45c"
      />
      <path d="M13 32c5.500-2.200 10.500-1.600 15 1.800v14c-4.500-3-9.500-3.600-15-1.800V32Z" fill="#fbf7ee" />
      <path d="M43 32c-5.500-2.200-10.500-1.600-15 1.800v14c4.500-3 9.500-3.600 15-1.800V32Z" fill="#eadfc4" />
      <path d="M28 33.800v14" stroke="#7c1f2e" strokeWidth="1.8" />
    </svg>
  );
}
