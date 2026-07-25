const skylineHeights = [78, 118, 92, 154, 130, 178, 104, 142, 84];

export default function CinematicPark() {
  return (
    <div className="cinematic-park">
      <div className="park-horizon-glow" />
      <div className="park-mist mist-one" />
      <div className="park-mist mist-two" />

      <div className="prototype-skyline" aria-hidden="true">
        {skylineHeights.map((height, index) => (
          <span
            key={`${height}-${index}`}
            style={{ height: `${height}px` }}
          />
        ))}
      </div>

      <div className="distant-tree-line" aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => (
          <span key={index} />
        ))}
      </div>

      <div className="prototype-canopy" aria-hidden="true">
        <span className="canopy-sail sail-left" />
        <span className="canopy-sail sail-centre" />
        <span className="canopy-sail sail-right" />

        <span className="canopy-column column-left" />
        <span className="canopy-column column-centre" />
        <span className="canopy-column column-right" />

        <span className="canopy-edge-light" />
      </div>

      <div className="prototype-energy-tower" aria-hidden="true">
        <span className="energy-spine" />
        <span className="energy-disc disc-one" />
        <span className="energy-disc disc-two" />
        <span className="energy-disc disc-three" />
        <span className="energy-disc disc-four" />
        <span className="energy-disc disc-five" />
        <span className="energy-disc disc-six" />
        <span className="tower-energy-core" />
      </div>

      <div className="prototype-command-hub" aria-hidden="true">
        <span className="hub-roof" />
        <span className="hub-body" />
        <span className="hub-window window-one" />
        <span className="hub-window window-two" />
        <span className="hub-door" />
        <span className="hub-status-light" />
        <span className="hub-label">ENERVERSE</span>
      </div>

      <div className="prototype-arch" aria-hidden="true">
        <span className="arch-left" />
        <span className="arch-right" />
        <span className="arch-top">ENERVERSE</span>
      </div>

      <div className="prototype-kiosk kiosk-one" aria-hidden="true">
        <span className="kiosk-screen" />
        <span className="kiosk-base" />
      </div>

      <div className="prototype-kiosk kiosk-two" aria-hidden="true">
        <span className="kiosk-screen" />
        <span className="kiosk-base" />
      </div>

      <div className="prototype-bench bench-one" aria-hidden="true">
        <span className="bench-seat" />
        <span className="bench-back" />
        <span className="bench-leg leg-left" />
        <span className="bench-leg leg-right" />
      </div>

      <div className="prototype-bench bench-two" aria-hidden="true">
        <span className="bench-seat" />
        <span className="bench-back" />
        <span className="bench-leg leg-left" />
        <span className="bench-leg leg-right" />
      </div>

      <div className="prototype-vawt" aria-hidden="true">
        <div className="vawt-rotor">
          <span className="vawt-top-ring" />
          <span className="vawt-bottom-ring" />
          <span className="vawt-crossbar crossbar-top" />
          <span className="vawt-crossbar crossbar-bottom" />

          <span className="vawt-blade rotor-blade-one" />
          <span className="vawt-blade rotor-blade-two" />
          <span className="vawt-blade rotor-blade-three" />
          <span className="vawt-blade rotor-blade-four" />
          <span className="vawt-blade rotor-blade-five" />
          <span className="vawt-blade rotor-blade-six" />
        </div>

        <span className="vawt-bearing" />
        <span className="vawt-pillar" />
        <span className="vawt-platform" />
        <span className="vawt-support support-left" />
        <span className="vawt-support support-right" />
        <span className="vawt-foot" />
      </div>

      <div className="landscape-cluster cluster-one" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="landscape-cluster cluster-two" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="landscape-cluster cluster-three" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <svg
        className="prototype-walkway"
        viewBox="0 0 1600 430"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="hexTilePattern"
            width="46"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M11.5 1H34.5L46 20L34.5 39H11.5L0 20Z"
              fill="rgba(35, 62, 48, 0.86)"
              stroke="rgba(219, 235, 221, 0.46)"
              strokeWidth="1.4"
            />
            <circle
              cx="23"
              cy="20"
              r="1.7"
              fill="rgba(169, 246, 100, 0.88)"
            />
          </pattern>

          <filter id="walkwayGlow">
            <feGaussianBlur stdDeviation="7" result="blurred" />
            <feMerge>
              <feMergeNode in="blurred" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          className="walkway-shadow"
          d="M-60 455C168 328 350 377 523 284C705 187 774 229 947 167C1128 103 1284 144 1660 -30"
        />

        <path
          className="walkway-tiles"
          d="M-60 455C168 328 350 377 523 284C705 187 774 229 947 167C1128 103 1284 144 1660 -30"
          stroke="url(#hexTilePattern)"
        />

        <path
          className="walkway-energy-soft"
          d="M-60 448C172 321 352 369 525 278C706 181 776 221 951 160C1132 97 1289 137 1660 -37"
        />

        <path
          className="walkway-energy-core"
          d="M-60 448C172 321 352 369 525 278C706 181 776 221 951 160C1132 97 1289 137 1660 -37"
        />

        <path
          className="walkway-energy-pulse"
          d="M-60 448C172 321 352 369 525 278C706 181 776 221 951 160C1132 97 1289 137 1660 -37"
        />
      </svg>

      <div className="park-light light-one" />
      <div className="park-light light-two" />
      <div className="park-light light-three" />
      <div className="park-light light-four" />
      <div className="park-light light-five" />

      <div className="park-foreground-shade" />
    </div>
  );
}
