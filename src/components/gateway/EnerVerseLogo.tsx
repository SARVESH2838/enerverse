type EnerVerseLogoProps = {
  className?: string;
  showTagline?: boolean;
};

export default function EnerVerseLogo({
  className = "",
  showTagline = false,
}: EnerVerseLogoProps) {
  return (
    <div className={`enerverse-brand ${className}`.trim()}>
      <div
        className="enerverse-wordmark"
        role="img"
        aria-label="EnerVerse"
      >
        <span className="wordmark-ener">ENER</span>

        <span className="logo-vmark" aria-hidden="true">
          <svg viewBox="0 0 88 118" focusable="false">
            <defs>
              <linearGradient id="enerverseVGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#77B94B" />
                <stop offset="100%" stopColor="#2F6B3C" />
              </linearGradient>
            </defs>

            <path
              d="M7 36C20 41 33 58 44 84C55 58 68 41 81 36C70 66 58 91 44 112C30 91 18 66 7 36Z"
              fill="url(#enerverseVGradient)"
            />
            <path
              d="M42 30C31 16 32 8 43 2C52 11 52 21 42 30Z"
              fill="#73B846"
            />
            <path
              d="M47 32C54 17 64 13 76 19C72 31 61 36 47 32Z"
              fill="#4D8D39"
            />
            <path
              d="M38 33C31 20 20 17 10 23C16 34 26 38 38 33Z"
              fill="#91C85D"
            />
          </svg>
        </span>

        <span className="wordmark-verse">VERSE</span>
      </div>

      {showTagline ? (
        <p className="brand-tagline">POWERING PEOPLE. PROTECTING PLANET.</p>
      ) : null}
    </div>
  );
}
