import Image from "next/image";
import { RevealSection } from "../shared/reveal-section";
import { Scribble } from "../shared/scribble";
import { ContactNote } from "./contact-note";

const SCRIBBLE_PATHS = [
  "M60 90C30 170 90 250 190 236C280 222 286 130 226 88C170 50 90 54 62 88",
  "M760 40C700 90 720 200 820 210C920 220 960 130 930 80C900 30 820 20 762 42",
  "M0 508C140 492 240 516 380 500S640 486 760 506S940 516 1000 510",
];

export function HomeThanks() {
  return (
    <RevealSection aria-labelledby="home-thanks-title">
      <div
        data-header-tone="photo"
        className="relative aspect-[1.9] overflow-hidden bg-[#2b8fd0] @max-[760px]:aspect-[.68]"
      >
        <Image
          src="/images/con2_1.jpg"
          alt=""
          data-header-tone="photo"
          fill
          sizes="100vw"
          className="object-cover object-[50%_20%] [filter:saturate(1.2)_brightness(.86)]"
        />
        <Scribble viewBox="0 0 1000 520" paths={SCRIBBLE_PATHS} />
        <h2 id="home-thanks-title" className="absolute top-[40%] left-[49%] m-0 -translate-1/2 -rotate-6 px-[.1em] font-script text-[19cqi] leading-none font-normal whitespace-nowrap text-white [-webkit-text-stroke:.03em_#fff] [filter:url(#jag)] animate-[k-pop_.9s_cubic-bezier(.3,1.4,.5,1)_.15s_both] @max-[760px]:top-[30%] @max-[760px]:left-[48%] @max-[760px]:-rotate-8 @max-[760px]:text-[26cqi]">
          Thank you
        </h2>
        <ContactNote />
        <p className="absolute right-0 bottom-[3.5%] left-0 m-0 text-center font-mono text-[14px] leading-none font-medium tracking-[-.02em] text-white [text-shadow:0_0_3px_#000000d9,0_0_10px_#000000b3]">
          © 2026 Dalre
        </p>
      </div>
    </RevealSection>
  );
}
