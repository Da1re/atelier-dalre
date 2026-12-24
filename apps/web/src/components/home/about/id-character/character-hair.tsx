import { FACE_FRAMING_LOCKS, FRONT_HAIR, SEE_THROUGH_BANGS } from "./character-paths";

export function CharacterHair() {
  return (
    <g>
      <path d={FRONT_HAIR} fill="url(#kab-ch-hair)" filter="url(#kab-ch-vh)" />
      <path d={SEE_THROUGH_BANGS} fill="url(#kab-ch-bang)" filter="url(#kab-ch-blur-xs)" />
      <path
        d="M56.5 35C55.5 41 54 46 52.5 50M45 38.5C43 44 41.5 48 41 52M62.5 34.5C64 40 65.5 45 66.5 49M75 37C77.5 43 78.5 47 79 51"
        fill="none"
        stroke="#2e1d16"
        strokeWidth=".55"
        strokeLinecap="round"
        opacity=".6"
      />
      <path d={FACE_FRAMING_LOCKS} fill="url(#kab-ch-lock)" filter="url(#kab-ch-vh)" />
      <g fill="none" stroke="#140b08" strokeWidth="1.2" strokeLinecap="round" opacity=".55">
        <path d="M56 35C56.5 30 57.5 25 59 21" />
        <path d="M93 38C97 45 93 52 96 59C99 66 95 72 98 78C99 82 101 85 105 87M89 54C92 60 88 66 91 72C93 78 90 85 94 90C95 93 97 96 99 97" />
        <path d="M27 38C23 45 27 52 24 59C21 66 25 72 22 78C21 82 18 86 12 89M31 54C28 60 32 66 29 72C27 78 30 85 26 91C25 94 22 97 20 100" />
        <path d="M43 22C35 27 31 34 30 42M77 22C85 27 89 34 90 42" strokeWidth="1" opacity=".7" />
      </g>
      <path
        d="M96 49C98 54 95 58 97 63M99 72C101 76 98 80 100 84M24 49C22 54 25 58 23 63M21 72C19 76 22 80 20 84M90 62C92 66 89 70 91 74M30 62C28 66 31 70 29 74M96 89C98 91 99 93 99 96M24 90C22 92 21 94 21 97"
        fill="none"
        stroke="#b08a74"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity=".5"
        filter="url(#kab-ch-blur-sm)"
      />
      <g fill="none" stroke="#fff" strokeLinecap="round" filter="url(#kab-ch-blur-sm)">
        <path d="M40 30Q48 22 60 20.5" strokeWidth="3" opacity=".28" />
        <path d="M70 21Q80 24 86 31" strokeWidth="2" opacity=".2" />
      </g>
    </g>
  );
}
