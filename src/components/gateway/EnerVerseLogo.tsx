type EnerVerseLogoProps = {
  className?: string;
  showTagline?: boolean;
};

export default function EnerVerseLogo({
  className = "",
  showTagline = false,
}: EnerVerseLogoProps) {
  return (
    <span
      className={`enerverse-logo ${className}`.trim()}
      aria-label="EnerVerse"
    >
      <span className="enerverse-wordmark" aria-hidden="true">
        <span className="enerverse-logo-dark">ENER</span>

        <svg
          className="enerverse-leaf-v"
          viewBox="0 0 76 86"
          xmlns="http://www.w3.org/2000/svg"
          focusable="false"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="enerverseLeafGradient"
              x1="10"
              y1="8"
              x2="65"
              y2="82"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#78C947" />
              <stop offset="1" stopColor="#2F7D36" />
            </linearGradient>
          </defs>

          <path
            d="M37.8 78.5C35.7 60.1 26.4 38.4 8.7 18.7C25.1 20.1 37.4 29.7 42.3 44.4C42.2 56.5 40.7 68.2 37.8 78.5Z"
            fill="url(#enerverseLeafGradient)"
          />

          <path
            d="M37.8 78.5C40.2 58.1 50.2 34.8 68.1 14.4C52 16.5 40.1 27.1 34.2 43.6C34.2 56.3 35.4 68 37.8 78.5Z"
            fill="url(#enerverseLeafGradient)"
          />

          <path
            d="M38.2 25.5C29.8 18.7 29.5 8.9 37.8 2.6C46.1 9.2 46.2 18.4 38.2 25.5Z"
            fill="#69B83F"
          />

          <path
            d="M37.8 77.8C37.2 62.2 37.3 45.7 38.2 25.2"
            fill="none"
            stroke="#2E7734"
            strokeWidth="3.3"
            strokeLinecap="round"
          />
        </svg>

        <span className="enerverse-logo-green">ERSE</span>
      </span>

      {showTagline ? (
        <span className="brand-tagline" aria-hidden="true">
          POWERING PEOPLE. PROTECTING PLANET.
        </span>
      ) : null}
    </span>
  );
}
