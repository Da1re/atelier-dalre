import Link from "next/link";
import type { ReactNode } from "react";

interface ProjectTitleLinkProps {
  href: string;
  children: ReactNode;
}

export function ProjectTitleLink({ href, children }: ProjectTitleLinkProps) {
  return (
    <Link
      href={href}
      className="cursor-pointer underline decoration-transparent decoration-[.05em] underline-offset-[.14em] transition-[text-decoration-color] duration-300 hover:decoration-current motion-reduce:transition-none"
    >
      {children}
    </Link>
  );
}
