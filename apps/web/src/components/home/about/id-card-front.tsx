import { CardHolder } from "./card-holder";
import { GithubQr } from "./github-qr";
import { IdCharacter } from "./id-character/id-character";

const FACTS = [
  { label: "Since", value: "2022" },
  { label: "Base", value: "Seoul" },
];

export function IdCardFront() {
  return (
    <CardHolder data-front="">
      <div
        aria-hidden="true"
        className="flex items-center justify-between rounded-t-[10px] bg-[#e4ddff] px-[14px] py-[9px] font-mono text-[15px] leading-none font-medium text-[#3b2f7a]"
      >
        <b>Dalre</b>
        <span className="text-[10px] font-medium tracking-[.16em]">ID CARD</span>
      </div>
      <div className="relative mx-auto mt-[14px] aspect-[.8] w-[60%] rounded-[6px] border border-[#e3e3e8] bg-[linear-gradient(180deg,#eef1f6,#d8dde7)] @max-[760px]:w-[54%]">
        <IdCharacter />
        <span
          aria-hidden="true"
          className="absolute -right-[12px] -bottom-[10px] size-[30px] rounded-full bg-[conic-gradient(from_30deg,#9be7ff,#c7b8ff,#ffd1e8,#fff3a6,#b8f2c9,#9be7ff)] shadow-[inset_0_0_0_2px_#ffffffb3,0_1px_3px_#0003]"
        />
      </div>
      <p className="mt-[12px] text-center font-mono text-[22px] leading-[1.1] font-medium tracking-[-.04em]">Subin Yoo</p>
      <p className="mt-[3px] text-center font-mono text-[12.5px] leading-[1.3] font-medium text-[#4a4f58]">
        Frontend Developer
      </p>
      <div className="mt-auto flex items-end justify-between gap-[8px] border-t-2 border-[#bcaef3] pt-[9px] pr-[12px] pb-[11px] pl-[14px]">
        <dl className="m-0 grid gap-[4px] font-mono text-[10.5px] leading-[1.2] font-medium">
          {FACTS.map(({ label, value }) => (
            <div key={label} className="flex gap-[6px]">
              <dt className="w-[3.8em] tracking-[.08em] text-[#4a4f58] uppercase">{label}</dt>
              <dd className="m-0">{value}</dd>
            </div>
          ))}
        </dl>
        <GithubQr />
      </div>
    </CardHolder>
  );
}
