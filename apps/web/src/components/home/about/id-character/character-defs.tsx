import { CHARACTER_FACE } from "./character-paths";

const VOLUMES = [
  { id: "kab-ch-vh", blur: 3.5, shade: "#0d0705", shadeOpacity: 0.75, shadeAt: [-3, -3.5], glow: "#a07a66", glowOpacity: 0.38, glowAt: [2.5, 3] },
  { id: "kab-ch-vs", blur: 4, shade: "#c9765e", shadeOpacity: 0.45, shadeAt: [-2.5, -3], glow: "#fff", glowOpacity: 0.5, glowAt: [2, 2.5] },
  { id: "kab-ch-vd", blur: 3.5, shade: "#1c1d21", shadeOpacity: 0.55, shadeAt: [-2.5, -2], glow: "#d4d7de", glowOpacity: 0.45, glowAt: [2.5, 2.5] },
];

const GRADIENTS = [
  { id: "kab-ch-skin", cx: "40%", cy: "34%", r: "75%", stops: ["#ffeee4", "#fcd9c6", "#f0b89f"], at: [0, 0.55, 1] },
  { id: "kab-ch-hair", cx: "38%", cy: "18%", r: "95%", stops: ["#523629", "#2e1d17", "#25170f", "#5c3828"], at: [0, 0.35, 0.78, 1] },
  { id: "kab-ch-lock", cx: "50%", cy: "20%", r: "90%", stops: ["#5e3e2f", "#3a251b", "#2a1912"], at: [0, 0.6, 1] },
  { id: "kab-ch-hood", cx: "40%", cy: "8%", r: "100%", stops: ["#7a7d85", "#5a5d64", "#404248"], at: [0, 0.5, 1] },
  { id: "kab-ch-hood-in", cx: "50%", cy: "10%", r: "90%", stops: ["#3c3e44", "#2d2f34"], at: [0, 1] },
  { id: "kab-ch-iris", cx: "45%", cy: "35%", r: "70%", stops: ["#6a4434", "#2e1d16", "#140c09"], at: [0, 0.55, 1] },
];

const BLURS = [
  { id: "kab-ch-blur", deviation: 2.4 },
  { id: "kab-ch-blur-sm", deviation: 1.2 },
  { id: "kab-ch-blur-xs", deviation: 0.25 },
];

export function CharacterDefs() {
  return (
    <defs>
      {GRADIENTS.map((gradient) => (
        <Gradient key={gradient.id} {...gradient} />
      ))}
      {VOLUMES.map((volume) => (
        <VolumeFilter key={volume.id} {...volume} />
      ))}
      {BLURS.map(({ id, deviation }) => (
        <filter key={id} id={id} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation={deviation} />
        </filter>
      ))}
      <linearGradient id="kab-ch-bang" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2c1b14" />
        <stop offset=".55" stopColor="#3d281e" stopOpacity=".92" />
        <stop offset="1" stopColor="#4a3226" stopOpacity=".55" />
      </linearGradient>
      <clipPath id="kab-ch-face">
        <path d={CHARACTER_FACE} />
      </clipPath>
    </defs>
  );
}

type GradientProps = (typeof GRADIENTS)[number];

function Gradient({ id, cx, cy, r, stops, at }: GradientProps) {
  return (
    <radialGradient id={id} cx={cx} cy={cy} r={r}>
      {stops.map((color, i) => (
        <stop key={at[i]} offset={at[i]} stopColor={color} />
      ))}
    </radialGradient>
  );
}

type VolumeFilterProps = (typeof VOLUMES)[number];

function VolumeFilter({ id, blur, shade, shadeOpacity, shadeAt, glow, glowOpacity, glowAt }: VolumeFilterProps) {
  return (
    <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
      <feComponentTransfer in="SourceAlpha" result="inv">
        <feFuncA type="table" tableValues="1 0" />
      </feComponentTransfer>
      <feGaussianBlur in="inv" stdDeviation={blur} result="soft" />
      <feOffset in="soft" dx={shadeAt[0]} dy={shadeAt[1]} result="shadeEdge" />
      <feFlood floodColor={shade} floodOpacity={shadeOpacity} />
      <feComposite in2="shadeEdge" operator="in" />
      <feComposite in2="SourceAlpha" operator="in" result="shade" />
      <feOffset in="soft" dx={glowAt[0]} dy={glowAt[1]} result="glowEdge" />
      <feFlood floodColor={glow} floodOpacity={glowOpacity} />
      <feComposite in2="glowEdge" operator="in" />
      <feComposite in2="SourceAlpha" operator="in" result="glow" />
      <feMerge>
        <feMergeNode in="SourceGraphic" />
        <feMergeNode in="shade" />
        <feMergeNode in="glow" />
      </feMerge>
    </filter>
  );
}
