import { CHARACTER_FACE } from "./character-paths";

export function CharacterFace() {
  return (
    <g>
      <path d={CHARACTER_FACE} fill="url(#kab-ch-skin)" filter="url(#kab-ch-vs)" />
      <g clipPath="url(#kab-ch-face)" filter="url(#kab-ch-blur)">
        <path d="M30 30C40 38 50 40 60 40C70 40 80 38 90 30V44C80 47 70 48 60 48C50 48 40 47 30 44Z" fill="#8a4d3a" opacity=".16" />
        <path d="M30 62C34 80 40 88 46 92L30 92ZM90 62C86 80 80 88 74 92L90 92Z" fill="#2a1a15" opacity=".35" />
      </g>
      <path d="M44 54.2Q48.5 51.6 53 53M67 53Q71.5 51.6 76 54.2" fill="none" stroke="#5a3a2c" strokeWidth="1.5" strokeLinecap="round" opacity=".7" />
      <g fill="#ff8080" opacity=".35" filter="url(#kab-ch-blur-sm)">
        <ellipse cx="44.5" cy="70" rx="5.5" ry="3.2" />
        <ellipse cx="75.5" cy="70" rx="5.5" ry="3.2" />
      </g>
      <ellipse cx="49.5" cy="62" rx="3.5" ry="4.1" fill="url(#kab-ch-iris)" />
      <ellipse cx="70.5" cy="62" rx="3.5" ry="4.1" fill="url(#kab-ch-iris)" />
      <path d="M45.5 59.6Q49.5 56.6 53.6 59.4M66.4 59.4Q70.5 56.6 74.5 59.6" fill="none" stroke="#1d120e" strokeWidth="1.25" strokeLinecap="round" />
      <g fill="#fff">
        <circle cx="51" cy="60.4" r="1.3" />
        <circle cx="72" cy="60.4" r="1.3" />
        <circle cx="48.4" cy="64" r=".6" opacity=".7" />
        <circle cx="69.4" cy="64" r=".6" opacity=".7" />
      </g>
      <path d="M59.2 68.5Q60.2 70.6 61.6 69.6" fill="none" stroke="#c9826c" strokeWidth="1.2" strokeLinecap="round" opacity=".75" />
      <ellipse cx="60.4" cy="66.5" rx="1.2" ry="2" fill="#fff" opacity=".45" filter="url(#kab-ch-blur-sm)" />
      <path d="M53.6 75.5Q60 81.5 66.4 75.5Q60 78.5 53.6 75.5Z" fill="#df7465" />
      <circle cx="75.6" cy="65.5" r=".7" fill="#6b4a3c" opacity=".7" />
    </g>
  );
}
