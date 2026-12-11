type LogoMarkProps = {
  /** Sizing and layout classes for the SVG. */
  className?: string;
  /**
   * Gradient id namespace. Give each placement its own prefix so several
   * marks can render in one document without colliding ids.
   */
  idPrefix?: string;
};

/**
 * FixShrink brand mark: a gradient tile holding a sharp geometric “F”,
 * finished with a soft highlight and a tiny compression spark.
 *
 * Pure vector, no text, transparent background. Drawn on a 64-unit grid
 * with bold geometry so it stays legible at favicon sizes.
 */
export function LogoMark({ className, idPrefix = "fixshrink" }: LogoMarkProps) {
  const tileId = `${idPrefix}-logo-tile`;
  const sheenId = `${idPrefix}-logo-sheen`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id={tileId}
          x1="8"
          y1="6"
          x2="58"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#C084FC" />
          <stop offset=".42" stopColor="#7C5CFF" />
          <stop offset="1" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient
          id={sheenId}
          x1="12"
          y1="8"
          x2="44"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFFFFF" stopOpacity=".38" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Rounded gradient tile */}
      <rect x="4" y="4" width="56" height="56" rx="17" fill={`url(#${tileId})`} />
      <rect
        x="4.75"
        y="4.75"
        width="54.5"
        height="54.5"
        rx="16.25"
        stroke="#FFFFFF"
        strokeOpacity=".26"
        strokeWidth="1.5"
      />

      {/* Soft light catching the top-left corner */}
      <path
        d="M21 4.75h22A16.25 16.25 0 0 1 59.25 21v6.5C48 22 34 14 15.5 12.5A16.2 16.2 0 0 1 21 4.75Z"
        fill={`url(#${sheenId})`}
      />

      {/* Geometric F */}
      <path
        d="M23 17h20v8H32v7h10v8H32v13h-9V17Z"
        fill="#FFFFFF"
        fillOpacity=".97"
      />

      {/* Compression spark in the corner */}
      <path
        d="M48 45.5 51.5 49 48 52.5 44.5 49 48 45.5Z"
        fill="#FFFFFF"
        fillOpacity=".55"
      />
    </svg>
  );
}
