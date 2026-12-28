import { HOOD_RIMS } from "./character-paths";

export function CharacterBody() {
  return (
    <g>
      <path d="M4 172C5 126 24 107 46 103H74C96 107 115 126 116 172Z" fill="url(#kab-ch-hood)" filter="url(#kab-ch-vd)" />
      <path d="M40 124C31 131 24 141 20 152M80 124C89 131 96 141 100 152" fill="none" stroke="#2e3035" strokeWidth="1" opacity=".5" />
      <path d="M42 102C43 94 50 90 60 90C70 90 77 94 78 102L72 104H48Z" fill="url(#kab-ch-hood-in)" filter="url(#kab-ch-vd)" />
      <path d="M51 82H69V98Q69 107 60 107Q51 107 51 98Z" fill="url(#kab-ch-skin)" filter="url(#kab-ch-vs)" />
      <ellipse cx="60" cy="86" rx="12" ry="5" fill="#c77a62" opacity=".5" filter="url(#kab-ch-blur-sm)" />
      <path d="M45 101Q60 111 75 101L64 134H56Z" fill="#fbf8f3" filter="url(#kab-ch-vs)" />
      <path d="M47 102.5Q60 111.5 73 102.5" fill="none" stroke="#e4ddd2" strokeWidth="1.6" />
      <path d={HOOD_RIMS} fill="url(#kab-ch-hood)" filter="url(#kab-ch-vd)" />
      <path d="M60 134V152" stroke="#2b2d32" strokeWidth="2.6" />
      <path d="M60 134V152" stroke="#c9ccd3" strokeWidth="1.3" strokeDasharray=".8 .9" />
      <rect x="58.2" y="135" width="3.6" height="7" rx="1.6" fill="#e8eaee" stroke="#2b2d32" strokeWidth=".8" />
      <path d="M51.5 113C51 121 53 127 51.5 136M68.5 113C69 120 67.5 125 69 132" fill="none" stroke="#fffaf0" strokeWidth="1.9" strokeLinecap="round" />
      <g fill="#b9bcc4">
        <rect x="50.2" y="135" width="2.6" height="4.6" rx="1" />
        <rect x="67.8" y="131" width="2.6" height="4.6" rx="1" />
      </g>
    </g>
  );
}
