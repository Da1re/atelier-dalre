import { CharacterBody } from "./character-body";
import { CharacterDefs } from "./character-defs";
import { CharacterFace } from "./character-face";
import { CharacterHair } from "./character-hair";
import { BACK_HAIR } from "./character-paths";

export function IdCharacter() {
  return (
    <svg viewBox="0 0 120 150" aria-hidden="true" className="block size-full rounded-[5px]">
      <CharacterDefs />
      <path d={BACK_HAIR} fill="url(#kab-ch-hair)" filter="url(#kab-ch-vh)" />
      <CharacterBody />
      <CharacterFace />
      <CharacterHair />
    </svg>
  );
}
