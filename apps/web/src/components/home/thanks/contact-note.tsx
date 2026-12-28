import { ContactRow } from "./contact-row";

const CONTACTS = [
  { label: "Email", href: "mailto:wien200922@gmail.com", address: "wien200922@gmail.com", external: false },
  { label: "GitHub", href: "https://github.com/Da1re", address: "github.com/Da1re", external: true },
  { label: "Blog", href: "https://dalre.tistory.com", address: "dalre.tistory.com", external: true },
];

export function ContactNote() {
  return (
    <div data-top-stop="" className="absolute right-[5%] bottom-[7%] z-2 w-[min(300px,32%)] -rotate-3 rounded-[4px] bg-[#fffdf6] px-[24px] pt-[26px] pb-[20px] text-[#111] shadow-[0_16px_34px_#0005] before:absolute before:top-[-15px] before:left-1/2 before:-ml-[58px] before:h-[30px] before:w-[116px] before:rotate-4 before:bg-[#efe2bccc] before:[clip-path:polygon(0_10%,5%_0,10%_12%,15%_0,85%_0,90%_12%,95%_0,100%_10%,100%_90%,95%_100%,90%_88%,85%_100%,15%_100%,10%_88%,5%_100%,0_90%)] animate-[k-up_.6s_cubic-bezier(.3,1.3,.5,1)_1.1s_both] @max-[760px]:right-[8%] @max-[760px]:bottom-[9%] @max-[760px]:left-[8%] @max-[760px]:w-auto @max-[760px]:-rotate-2 @max-[760px]:px-[20px] @max-[760px]:pt-[22px] @max-[760px]:pb-[16px]">
      <p className="m-0 mb-[15px] font-mono text-[24px] leading-none font-medium tracking-[-.05em]">Contact</p>
      <ul className="m-0 list-none p-0">
        {CONTACTS.map((contact) => (
          <ContactRow key={contact.label} {...contact} />
        ))}
      </ul>
    </div>
  );
}
