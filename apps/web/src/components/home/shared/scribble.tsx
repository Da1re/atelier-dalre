interface ScribbleProps {
  viewBox: string;
  paths: string[];
}

export function Scribble({ viewBox, paths }: ScribbleProps) {
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-0 size-full fill-none stroke-[#111] stroke-3 [filter:url(#jag2)]"
    >
      {paths.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          className="[stroke-dasharray:1] animate-[k-draw_1.6s_ease-out_both]"
          style={{ animationDelay: `${0.3 + i * 0.15}s` }}
        />
      ))}
    </svg>
  );
}
