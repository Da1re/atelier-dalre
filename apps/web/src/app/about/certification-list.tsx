import Image from "next/image";
import { CERTIFICATIONS } from "./models";

type Certification = (typeof CERTIFICATIONS)[number];

interface CertificationItemProps {
  certification: Certification;
}

function CertificationItem({ certification }: CertificationItemProps) {
  const { name, issuer, date, pinned } = certification;

  return (
    <li className="border-b border-foreground/10 py-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <span className="w-4 h-4 flex items-center justify-center shrink-0">
          {pinned && (
            <Image
              src="/images/star-icon.svg"
              alt="pinned"
              width={16}
              height={16}
              className="w-4 h-4"
            />
          )}
        </span>
        <div>
          <p
            className={`text-lg  tracking-[-0.5px] ${pinned ? "text-primary font-semibold" : "text-foreground"}`}
          >
            {name}
          </p>
          {issuer && (
            <p className="text-sm text-foreground/65 mt-0.5">{issuer}</p>
          )}
        </div>
      </div>
      <p className="text-xs text-foreground/65 font-mono">{date}</p>
    </li>
  );
}

export function CertificationList() {
  const pinnedItems = CERTIFICATIONS.filter((c) => c.pinned);
  const rest = CERTIFICATIONS.filter((c) => !c.pinned);

  return (
    <div className="mb-20">
      <h2 className="text-[13px] font-semibold tracking-[3px] text-foreground/65 uppercase mb-8">
        Certifications
      </h2>
      <ul className="border-t border-foreground/10">
        {pinnedItems.map((c) => (
          <CertificationItem key={c.name} certification={c} />
        ))}
      </ul>
      {rest.length > 0 && (
        <details className="group">
          <summary className="border-b border-foreground/10 py-5 flex items-center justify-between list-none [&::-webkit-details-marker]:hidden text-sm font-semibold text-foreground/65 hover:text-foreground transition-colors cursor-pointer">
            그 외 자격증 {rest.length}개
            <span
              aria-hidden="true"
              className="transition-transform group-open:rotate-180"
            >
              ▾
            </span>
          </summary>
          <ul>
            {rest.map((c) => (
              <CertificationItem key={c.name} certification={c} />
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
