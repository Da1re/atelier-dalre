import Image from "next/image";
import { Pill } from "../shared/pill";
import { RevealSection } from "../shared/reveal-section";
import { Scribble } from "../shared/scribble";
import { HeroStickers } from "./hero-stickers";

const PILLS = ["@Da1re", "Frontend Developer"];

const SCRIBBLE_PATHS = [
  "M400 14C376 120 420 206 522 212C640 220 702 150 692 62C682-14 560-24 470 12",
  "M830 330C758 362 760 522 862 560C962 598 1010 480 990 400C970 320 900 300 832 334",
  "M482 486C430 562 500 690 640 680C762 670 792 560 722 500C662 450 540 442 486 484",
  "M42 118C10 200 62 300 162 290C252 280 262 180 202 130C152 90 72 80 46 116",
  "M0 610C110 580 200 650 320 612S520 560 600 600",
];

export function HomeHero() {
  return (
    <RevealSection mode="hero" aria-labelledby="home-hero-title" data-top-start="">
      <div
        data-header-tone="photo"
        className="relative aspect-[1.48] overflow-hidden bg-[#2b8fd0] @max-[760px]:aspect-[.8]"
      >
        <Image
          src="/images/con2_1.jpg"
          alt=""
          data-header-tone="photo"
          fill
          preload
          sizes="100vw"
          className="object-cover [filter:saturate(1.2)_brightness(.86)]"
        />
        <Scribble viewBox="0 0 1000 680" paths={SCRIBBLE_PATHS} />
        <h1 id="home-hero-title" className="absolute top-[46%] left-[49%] m-0 focus:outline-none -translate-1/2 -rotate-5 px-[.1em] font-script text-[24cqi] leading-none font-normal whitespace-nowrap text-white [-webkit-text-stroke:.03em_#fff] [filter:url(#jag)] animate-[k-pop_.9s_cubic-bezier(.3,1.4,.5,1)_.15s_both] @max-[760px]:top-[40%] @max-[760px]:left-[48%] @max-[760px]:-rotate-8 @max-[760px]:text-[27cqi]">
          Portfolio
        </h1>
        <HeroStickers />
        <div className="absolute right-[3.5%] bottom-[9%] left-[4%] flex items-center justify-between gap-2.5 @max-[760px]:bottom-[5%] @max-[760px]:flex-wrap @max-[760px]:justify-center @max-[760px]:gap-2">
          {PILLS.map((label, i) => (
            <Pill
              key={label}
              style={{ animationDelay: `${1.5 + i * 0.1}s` }}
              className="text-[2.3cqi] animate-[k-up_.6s_cubic-bezier(.3,1.3,.5,1)_both] @max-[760px]:text-[4cqi]"
            >
              {label}
            </Pill>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
