export function KitschDefs() {
  return (
    <svg className="absolute size-0" aria-hidden="true" focusable="false">
      <filter id="jag" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves={1} seed={4} />
        <feDisplacementMap in="SourceGraphic" scale={12} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="jag2">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={7} />
        <feDisplacementMap in="SourceGraphic" scale={4} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="grain" x="-4%" y="-8%" width="108%" height="116%">
        <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves={1} seed={2} />
        <feDisplacementMap in="SourceGraphic" scale={6} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="torn" x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves={4} seed={5} result="n" />
        <feColorMatrix in="n" type="matrix" values=".2 0 0 0 0  .32 0 0 0 .03  .6 0 0 0 .14  0 0 0 0 1" result="c" />
        <feComposite in="c" in2="SourceAlpha" operator="in" result="f" />
        <feTurbulence type="fractalNoise" baseFrequency=".45" numOctaves={2} seed={11} result="d" />
        <feDisplacementMap in="f" in2="d" scale={34} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="inkt" x="-6%" y="-6%" width="112%" height="112%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={7} result="t" />
        <feDisplacementMap in="SourceGraphic" in2="t" scale={4} xChannelSelector="R" yChannelSelector="G" result="d" />
        <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves={2} seed={3} result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -3.4 0 0 0 3.05" result="m" />
        <feComposite in="d" in2="m" operator="in" />
      </filter>
      <filter id="dis" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves={2} seed={8} />
        <feDisplacementMap in="SourceGraphic" scale={16} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
