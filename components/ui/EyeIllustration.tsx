/**
 * Bespoke iris illustration — pure SVG so it is razor sharp at any size,
 * weighs a few kilobytes, and animates on the compositor.
 */
export function EyeIllustration({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-square w-full ${className}`}>
      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full blur-[70px]"
        style={{
          background:
            "radial-gradient(circle at 45% 40%, rgba(200,169,106,0.42), rgba(200,169,106,0.05) 62%, transparent 72%)",
        }}
      />

      {/* slowly counter-rotating measurement rings */}
      <svg
        viewBox="0 0 400 400"
        className="animate-spin-slower absolute inset-0 size-full text-gold/25"
        aria-hidden="true"
      >
        <circle
          cx="200"
          cy="200"
          r="190"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="2 10"
        />
        <circle
          cx="200"
          cy="200"
          r="171"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray="34 14 6 14"
          opacity="0.75"
        />
      </svg>

      <svg
        viewBox="0 0 400 400"
        className="animate-spin-slow absolute inset-[7%] size-[86%] text-gold/30"
        aria-hidden="true"
      >
        <circle
          cx="200"
          cy="200"
          r="196"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="1 16"
          strokeLinecap="round"
        />
      </svg>

      {/* the eye */}
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 size-full drop-shadow-[0_28px_60px_rgba(120,96,50,0.28)]"
        role="img"
        aria-label="Illustration of a human eye"
      >
        <defs>
          <radialGradient id="sclera" cx="42%" cy="36%" r="78%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="58%" stopColor="#FDFAF3" />
            <stop offset="100%" stopColor="#EFE6D4" />
          </radialGradient>

          <radialGradient id="iris" cx="40%" cy="35%" r="72%">
            <stop offset="0%" stopColor="#E7CE9C" />
            <stop offset="34%" stopColor="#C8A96A" />
            <stop offset="72%" stopColor="#8E7238" />
            <stop offset="100%" stopColor="#59461F" />
          </radialGradient>

          <radialGradient id="pupil" cx="42%" cy="38%" r="70%">
            <stop offset="0%" stopColor="#2A2418" />
            <stop offset="100%" stopColor="#0B0906" />
          </radialGradient>

          <linearGradient id="lidShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1C1A17" stopOpacity="0.2" />
            <stop offset="45%" stopColor="#1C1A17" stopOpacity="0" />
          </linearGradient>

          <clipPath id="eyeClip">
            <path d="M22 200c46-72 104-110 178-110s132 38 178 110c-46 72-104 110-178 110S68 272 22 200Z" />
          </clipPath>
        </defs>

        {/* eye white */}
        <path
          d="M22 200c46-72 104-110 178-110s132 38 178 110c-46 72-104 110-178 110S68 272 22 200Z"
          fill="url(#sclera)"
        />

        <g clipPath="url(#eyeClip)">
          {/* faint vessels */}
          <g stroke="#C89B8C" strokeWidth="1.1" fill="none" opacity="0.32">
            <path d="M28 196c22 4 36 12 46 24" />
            <path d="M34 216c20-2 34 3 44 14" />
            <path d="M372 198c-24 3-39 11-49 24" />
            <path d="M366 180c-22 0-36 5-46 15" />
          </g>

          {/* iris */}
          <circle cx="200" cy="200" r="82" fill="url(#iris)" />

          {/* iris fibres */}
          <g stroke="#F2DCAE" strokeWidth="1.15" opacity="0.4" strokeLinecap="round">
            {Array.from({ length: 56 }).map((_, i) => {
              const a = (i / 56) * Math.PI * 2;
              const inner = i % 2 ? 34 : 40;
              const outer = i % 3 ? 78 : 72;
              return (
                <line
                  key={i}
                  x1={200 + Math.cos(a) * inner}
                  y1={200 + Math.sin(a) * inner}
                  x2={200 + Math.cos(a) * outer}
                  y2={200 + Math.sin(a) * outer}
                />
              );
            })}
          </g>

          {/* collarette + limbal ring */}
          <circle
            cx="200"
            cy="200"
            r="45"
            fill="none"
            stroke="#F5E2B6"
            strokeWidth="2"
            opacity="0.32"
          />
          <circle
            cx="200"
            cy="200"
            r="82"
            fill="none"
            stroke="#3D2F13"
            strokeWidth="5"
            opacity="0.5"
          />

          {/* pupil */}
          <circle cx="200" cy="200" r="34" fill="url(#pupil)" />

          {/* specular highlights */}
          <ellipse cx="176" cy="172" rx="21" ry="15" fill="#FFFFFF" opacity="0.82" transform="rotate(-28 176 172)" />
          <circle cx="222" cy="228" r="8" fill="#FFFFFF" opacity="0.3" />

          {/* upper lid shadow */}
          <rect x="0" y="60" width="400" height="120" fill="url(#lidShade)" />
        </g>

        {/* lid lines */}
        <path
          d="M22 200c46-72 104-110 178-110s132 38 178 110"
          fill="none"
          stroke="#1C1A17"
          strokeOpacity="0.5"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M22 200c46 72 104 110 178 110s132-38 178-110"
          fill="none"
          stroke="#1C1A17"
          strokeOpacity="0.32"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* brow accent */}
        <path
          d="M78 118c38-30 80-45 122-45s84 15 122 45"
          fill="none"
          stroke="#C8A96A"
          strokeOpacity="0.45"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="4 12"
        />
      </svg>

      {/* crosshair reticle, like a slit-lamp overlay */}
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 size-full text-gold/40"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="1">
          <path d="M200 96v-26M200 330v-26M104 200H78M322 200h-26" />
        </g>
        <circle cx="200" cy="200" r="118" fill="none" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 9" opacity="0.6" />
      </svg>
    </div>
  );
}
