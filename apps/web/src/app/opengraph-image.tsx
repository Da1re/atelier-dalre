import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { CSSProperties } from "react";

export const alt = "Dalre — SUBIN YOO, Frontend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SCRIBBLE_PATHS = [
  "M400 14C376 120 420 206 522 212C640 220 702 150 692 62C682-14 560-24 470 12",
  "M830 330C758 362 760 522 862 560C962 598 1010 480 990 400C970 320 900 300 832 334",
  "M42 118C10 200 62 300 162 290C252 280 262 180 202 130C152 90 72 80 46 116",
];

interface OgSticker {
  label: string;
  top: number;
  left: number;
  background: string;
  rotate: number;
  font?: CSSProperties;
}

interface OgPillProps {
  label: string;
  side: CSSProperties;
}

const PILLS: OgPillProps[] = [
  { label: "@Da1re", side: { left: 48 } },
  { label: "SUBIN YOO · Frontend Developer", side: { right: 48 } },
];

function getStickers(year: string): OgSticker[] {
  return [
    { label: "frontend", top: 92, left: 96, background: "#22e01f", rotate: 12 },
    { label: "a11y", top: 70, left: 830, background: "#ff2fd2", rotate: 4 },
    {
      label: "design system",
      top: 380,
      left: 170,
      background: "#1fe0f0",
      rotate: -8,
    },
    {
      label: year,
      top: 318,
      left: 880,
      background: "#ffe11a",
      rotate: -9,
      font: { fontFamily: "Lexend", fontWeight: 600, fontSize: 62 },
    },
  ];
}

function readOgFont(file: string) {
  return readFile(join(process.cwd(), "assets", "og", file));
}

interface OgStickerLabelProps {
  sticker: OgSticker;
}

function OgStickerLabel({ sticker }: OgStickerLabelProps) {
  const style: CSSProperties = {
    position: "absolute",
    top: sticker.top,
    left: sticker.left,
    display: "flex",
    border: "5px solid #111",
    borderRadius: "50%",
    padding: "10px 30px 16px",
    background: sticker.background,
    color: "#111",
    fontFamily: "DM Mono",
    fontWeight: 500,
    fontSize: 46,
    letterSpacing: "-0.05em",
    lineHeight: 1,
    transform: `rotate(${sticker.rotate}deg)`,
    ...sticker.font,
  };

  return <div style={style}>{sticker.label}</div>;
}

function OgPill({ label, side }: OgPillProps) {
  const style: CSSProperties = {
    position: "absolute",
    bottom: 44,
    ...side,
    display: "flex",
    border: "4px solid #111",
    borderRadius: 999,
    padding: "12px 32px 15px",
    background: "#fff",
    color: "#111",
    fontFamily: "Lexend",
    fontWeight: 500,
    fontSize: 30,
    letterSpacing: "-0.06em",
    lineHeight: 1,
  };

  return <div style={style}>{label}</div>;
}

export default async function OpengraphImage() {
  const [photo, yellowtail, dmMono, lexendMedium, lexendSemiBold] =
    await Promise.all([
      readFile(join(process.cwd(), "public/images/con2_1.jpg"), "base64"),
      readOgFont("Yellowtail-Regular.ttf"),
      readOgFont("DMMono-Medium.ttf"),
      readOgFont("Lexend-Medium.ttf"),
      readOgFont("Lexend-SemiBold.ttf"),
    ]);
  const stickers = getStickers(String(new Date().getFullYear()));

  return new ImageResponse(
    <div
      style={{
        position: "relative",
        display: "flex",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background: "#2b8fd0",
      }}
    >
      <img
        src={`data:image/jpeg;base64,${photo}`}
        alt=""
        width={1200}
        height={630}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1200,
          height: 630,
          objectFit: "cover",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          display: "flex",
          width: 1200,
          height: 630,
          background: "rgba(0,0,0,.16)",
        }}
      />
      <svg
        width={1200}
        height={630}
        viewBox="0 0 1000 680"
        preserveAspectRatio="none"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        {SCRIBBLE_PATHS.map((d) => (
          <path key={d} d={d} fill="none" stroke="#111" strokeWidth={3} />
        ))}
      </svg>
      <div
        style={{
          position: "absolute",
          top: 120,
          left: 150,
          display: "flex",
          fontFamily: "Yellowtail",
          fontSize: 290,
          lineHeight: 1,
          color: "#fff",
          transform: "rotate(-5deg)",
        }}
      >
        Portfolio
      </div>
      {stickers.map((s) => (
        <OgStickerLabel key={s.label} sticker={s} />
      ))}
      {PILLS.map((p) => (
        <OgPill key={p.label} {...p} />
      ))}
    </div>,
    {
      ...size,
      fonts: [
        { name: "Yellowtail", data: yellowtail, weight: 400 },
        { name: "DM Mono", data: dmMono, weight: 500 },
        { name: "Lexend", data: lexendMedium, weight: 500 },
        { name: "Lexend", data: lexendSemiBold, weight: 600 },
      ],
    },
  );
}
