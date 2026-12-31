/**
 * Trip Recap's mark, drawn the way the portfolio draws its planets: the teal Projects planet, smooth and lit from the
 * upper left, with its surface turning slowly inside the disc, and Trip Recap as the coral moon on its orbit, trailing
 * a dotted route. One small SVG and one CSS transform, so it costs nothing to render.
 */
export default function TripMark({className}: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" width={44} height={44}>
      <defs>
        <radialGradient id="tm-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.55" stopColor="#a6f4ea" stopOpacity="0.28" />
          <stop offset="1" stopColor="#a6f4ea" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="tm-shade" cx="0.34" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.32" />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#090b10" stopOpacity="0.42" />
        </radialGradient>
        <clipPath id="tm-disc">
          <circle cx="32" cy="33" r="16" />
        </clipPath>
      </defs>
      <circle cx="32" cy="33" r="23" fill="url(#tm-halo)" />
      <ellipse cx="32" cy="33" rx="27" ry="8" transform="rotate(-20 32 33)" fill="none" stroke="#a6f4ea" strokeWidth="1" opacity="0.35" />
      <circle cx="32" cy="33" r="16" fill="#2ec4b6" />
      <g clipPath="url(#tm-disc)">
        <g className="mark-turn">
          {[0, 40].map((dx) => (
            <g key={dx} transform={`translate(${dx} 0)`}>
              <ellipse cx="24" cy="25" rx="10" ry="2.6" fill="#5fd8cc" />
              <ellipse cx="38" cy="36" rx="11" ry="3.2" fill="#1fa597" />
              <ellipse cx="28" cy="44" rx="7" ry="2" fill="#8be8de" opacity="0.8" />
            </g>
          ))}
        </g>
        <circle cx="32" cy="33" r="16" fill="url(#tm-shade)" />
      </g>
      <path d="M8.5 42.5c4 4.6 12 6.4 21 4.6" fill="none" stroke="#f2ede4" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" strokeDasharray="0.1 3.4" />
      <path d="M44 18.4c3.5-2.6 7.6-4.4 11.4-5" fill="none" stroke="#a6f4ea" strokeWidth="1" opacity="0.35" strokeLinecap="round" />
      <circle cx="51.5" cy="14.5" r="4.6" fill="#ff6b6b" />
      <circle cx="50.2" cy="13.2" r="1.6" fill="#ffffff" opacity="0.35" />
    </svg>
  );
}
