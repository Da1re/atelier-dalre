interface TextCardBodyProps {
  title: string;
  note: string;
  number?: string;
}

export function TextCardBody({ title, note, number }: TextCardBodyProps) {
  return (
    <>
      {number && (
        <small className="mb-[12px] font-mono text-[12px] leading-none font-medium tracking-[.12em] uppercase opacity-70">
          {number}
        </small>
      )}
      <b className="font-sans text-[clamp(18px,2.15cqi,28px)] leading-[1.2] font-extrabold tracking-[-.045em] break-keep @max-[760px]:text-[5cqi]">
        {title}
      </b>
      <span className="mt-auto font-lexend text-[14px] leading-[1.4] font-medium tracking-[-.02em] break-keep opacity-88 @max-[760px]:text-[13.5px]">
        {note}
      </span>
    </>
  );
}
