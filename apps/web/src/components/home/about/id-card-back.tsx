import clsx from "clsx";
import Link from "next/link";
import { HIGHLIGHT_SWIPE } from "@/components/shared/constants/highlight";
import { CardHolder } from "./card-holder";

const NOW_ROWS = [
  { label: "Work", title: "(주)세이코어", note: "Frontend Developer · 2024.11 ~" },
  { label: "Study", title: "한양대학교 공학대학원", note: "컴퓨터 공학 석사과정 · 2025 ~" },
  { label: "Hold", title: "정보처리기사 · SQLD", note: "그 외 자격증 4개" },
];

export function IdCardBack() {
  return (
    <CardHolder data-back="" className="[rotate:y_180deg]">
      <h3 className="m-0 flex items-center justify-between rounded-t-[10px] bg-[#e4ddff] px-[14px] py-[9px] font-mono text-[15px] leading-none font-medium text-[#3b2f7a]">
        <b className="flex items-center gap-[8px]">
          <span
            aria-hidden="true"
            className="size-[8px] animate-[k-blink_1.6s_ease-in-out_infinite] rounded-full bg-[#3ab48d] shadow-[0_0_0_3px_#3ab48d40]"
          />
          Now
        </b>
        <span aria-hidden="true" className="text-[10px] font-medium tracking-[.16em]">
          Dalre
        </span>
      </h3>
      <dl className="mx-[16px] mt-[18px] mb-0 grid gap-[14px]">
        {NOW_ROWS.map(({ label, title, note }) => (
          <div
            key={label}
            className="grid gap-[5px] border-t-[1.5px] border-dashed border-[#11111126] pt-[14px] first:border-t-0 first:pt-0"
          >
            <dt className="font-mono text-[10.5px] leading-none font-medium tracking-[.08em] text-[#3a3f48] uppercase">
              {label}
              <i className="ml-px rounded-[3px] bg-[#fff1a8] px-[3px] py-px text-[#111] not-italic">ing</i>
            </dt>
            <dd className="m-0">
              <b className="block font-sans text-[14.5px] leading-[1.35] font-semibold tracking-[-.02em]">{title}</b>
              <span className="block font-lexend text-[11.5px] leading-[1.4] tracking-[-.02em] text-[#4a4f58]">
                {note}
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <Link
        href="/about"
        className={clsx(
          "mx-[16px] mt-auto mb-[18px] inline-block cursor-pointer self-start border-b-[1.5px] border-[#111] pb-[3px] font-sans text-[12.5px] leading-none font-semibold",
          HIGHLIGHT_SWIPE,
        )}
      >
        About에서 전체 보기 →
      </Link>
    </CardHolder>
  );
}
