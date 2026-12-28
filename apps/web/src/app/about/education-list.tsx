import { EDUCATION } from "./models";

export function EducationList() {
  return (
    <div className="mb-20">
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-[13px] font-semibold tracking-[3px] text-foreground/65 uppercase">
          Education
        </h2>
        <span className="text-[12px] font-semibold px-3 py-1 rounded-full border border-foreground/20 text-foreground/65">
          대학원(석사) 재학 중
        </span>
      </div>
      <ul className="border-t border-foreground/10">
        {EDUCATION.map((e) => (
          <li
            key={e.school}
            className="border-b border-foreground/10 py-6 flex items-center justify-between"
          >
            <div className="flex items-center gap-6">
              <div>
                <p className="text-lg font-normal text-foreground tracking-[-0.5px]">
                  {e.school}
                </p>
                <p className="text-sm text-foreground/65 mt-0.5">
                  {e.major} · {e.degree}
                  {e.gpa && (
                    <span className="ml-2 text-xs font-mono">GPA {e.gpa}</span>
                  )}
                </p>
              </div>
            </div>
            <p className="text-xs text-foreground/65 font-mono">{e.period}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
