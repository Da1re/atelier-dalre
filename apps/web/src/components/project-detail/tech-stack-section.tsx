interface TechStackSectionProps {
  techStack: string[]
}

export function TechStackSection({ techStack }: TechStackSectionProps) {
  return (
    <div className="px-5 md:px-15 mb-15">
      <h2 className="text-[13px] font-semibold tracking-[2px] text-foreground/40 uppercase mb-4">
        Tech Stack
      </h2>
      <div className="flex flex-wrap gap-2">
        {techStack.map((tech) => (
          <span
            key={tech}
            className="text-[13px] font-semibold px-3.5 py-1.5 rounded-full border border-foreground/15 text-foreground"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}
