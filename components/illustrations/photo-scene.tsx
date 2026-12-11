type PhotoSceneProps = {
  className?: string;
  idPrefix?: string;
};

/**
 * Decorative mountain-lake artwork used inside the hero's floating photo
 * card. Pure SVG so it stays crisp at every size and needs no image asset.
 */
export function PhotoScene({
  className,
  idPrefix = "scene",
}: PhotoSceneProps) {
  const skyId = `${idPrefix}-sky`;
  const mountainId = `${idPrefix}-mountain`;
  const peakId = `${idPrefix}-peak`;
  const lakeId = `${idPrefix}-lake`;
  const sunId = `${idPrefix}-sun`;

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label="Illustration of a mountain lake at dusk"
    >
      <defs>
        <linearGradient id={skyId} x1="200" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
          <stop stopColor="#150B33" />
          <stop offset=".45" stopColor="#3B1D7A" />
          <stop offset=".78" stopColor="#7C3AED" />
          <stop offset="1" stopColor="#C4B5FD" />
        </linearGradient>
        <linearGradient id={mountainId} x1="120" y1="70" x2="300" y2="220" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2A1A58" />
          <stop offset="1" stopColor="#160B34" />
        </linearGradient>
        <linearGradient id={peakId} x1="200" y1="80" x2="200" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F1EBFF" />
          <stop offset="1" stopColor="#B9A8F5" stopOpacity=".55" />
        </linearGradient>
        <linearGradient id={lakeId} x1="200" y1="190" x2="200" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B2B72" />
          <stop offset=".5" stopColor="#221547" />
          <stop offset="1" stopColor="#120A28" />
        </linearGradient>
        <radialGradient id={sunId} cx="0" cy="0" r="1" gradientTransform="translate(294 78) rotate(90) scale(46)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE68A" />
          <stop offset=".55" stopColor="#F5D0FE" stopOpacity=".75" />
          <stop offset="1" stopColor="#C4B5FD" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky */}
      <rect width="400" height="300" fill={`url(#${skyId})`} />

      {/* Stars */}
      <g fill="#FFFFFF" fillOpacity=".7">
        <circle cx="48" cy="38" r="1.3" />
        <circle cx="94" cy="66" r="1" />
        <circle cx="150" cy="28" r="1.2" />
        <circle cx="212" cy="52" r="1" />
        <circle cx="252" cy="30" r="1.4" />
        <circle cx="348" cy="54" r="1.1" />
        <circle cx="378" cy="34" r="1.3" />
        <circle cx="330" cy="96" r=".9" />
      </g>

      {/* Sun / moon glow */}
      <circle cx="294" cy="78" r="46" fill={`url(#${sunId})`} />
      <circle cx="294" cy="78" r="11" fill="#FFF7D6" fillOpacity=".95" />

      {/* Far mountains */}
      <path
        d="M0 186 58 128l40 34 44-58 58 62 34-28 48 44 38-26 60 42v68H0v-62Z"
        fill={`url(#${mountainId})`}
        fillOpacity=".72"
      />

      {/* Main mountain range */}
      <path
        d="M-20 208 62 116l52 54 34-38 62 70 44-46 52 52 48-34 66 54v60H-20v-80Z"
        fill={`url(#${mountainId})`}
      />

      {/* Snow cap on the tallest peak */}
      <path
        d="m88 148 26-32 26 32-13-8-13 10-9-9-8 8-9-1Z"
        fill={`url(#${peakId})`}
      />
      <path
        d="m236 168 26-26 22 22-9-4-8 7-7-6-6 6-6-4-12 5Z"
        fill={`url(#${peakId})`}
        fillOpacity=".6"
      />

      {/* Pines */}
      <g fill="#0E0722" fillOpacity=".9">
        <path d="m36 206 9-18 9 18h-5l7 12H32l7-12h-3Z" />
        <path d="m58 212 7-14 7 14h-4l6 10H56l5-10h-3Z" />
        <path d="m322 202 10-20 10 20h-5l7 13h-24l7-13h-5Z" />
        <path d="m348 210 7-14 7 14h-4l6 10h-18l6-10h-4Z" />
      </g>

      {/* Lake */}
      <path d="M0 208h400v92H0v-92Z" fill={`url(#${lakeId})`} />
      <path
        d="M156 300c12-28 19-44 31-62 8-12 18-20 34-22-20 4-32 16-40 30-10 18-16 36-25 54Zm96 0c-9-22-16-38-27-52-7-9-16-16-29-19 12 2 21 8 27 16 11 14 18 34 29 55Z"
        fill="#C4B5FD"
        fillOpacity=".07"
      />

      {/* Faceted water facets */}
      <g stroke="#C4B5FD" strokeOpacity=".14" strokeWidth="1">
        <path d="M18 236h84l-22 14H40l-22-14Z" fill="#FFFFFF" fillOpacity=".04" />
        <path d="M140 262h74l-18 12h-56l-18-12Z" fill="#FFFFFF" fillOpacity=".035" />
        <path d="M282 232h80l-20 13h-60l-20-13Z" fill="#FFFFFF" fillOpacity=".04" />
        <path d="M226 286h88l-20 12h-68l-20-12Z" fill="#FFFFFF" fillOpacity=".03" />
      </g>

      {/* Soft top light */}
      <rect width="400" height="300" fill="#FFFFFF" fillOpacity=".02" />
    </svg>
  );
}
