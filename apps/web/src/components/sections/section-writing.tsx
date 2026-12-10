import { TapeTitle } from "@/components/shared/tape-title";
import { WRITING_POSTS } from "@/models/writing-data";

export function SectionWriting() {
  return (
    <section>
      <div className="flex justify-between items-end mb-10 md:mb-15 border-t border-foreground/25 pt-10">
        <TapeTitle>Writing</TapeTitle>
        <a
          href="https://dalre.tistory.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-primary hover:opacity-60 transition-opacity pb-2.5 cursor-pointer"
        >
          블로그 가기 <span aria-hidden="true">↗</span>
          <span className="sr-only">(새 창)</span>
        </a>
      </div>

      <WritingList />
    </section>
  );
}

function WritingList() {
  if (WRITING_POSTS.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-foreground/65 border-y border-foreground/10">
        첫 글 준비 중
      </p>
    );
  }

  return (
    <ul className="border-t border-foreground/10">
      {WRITING_POSTS.map((post) => (
        <li key={post.href} className="border-b border-foreground/10">
          <a
            href={post.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid grid-cols-[1fr_auto] items-center gap-3.5 md:gap-5 py-4 md:py-5 px-2 rounded-lg hover:bg-foreground/3 transition-colors cursor-pointer"
          >
            <h3 className="min-w-0 text-base md:text-lg font-normal text-foreground tracking-[-0.5px] transition-transform group-hover:translate-x-1">
              {post.title}
              <span className="sr-only">(새 창)</span>
            </h3>
            <span className="font-mono text-[11.5px] text-foreground/65">
              {post.date}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
