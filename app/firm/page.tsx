import type { Metadata } from "next";
import { advisory, disputes, introduction } from "@/lib/content";
import { EnquiriesBand, ForumsBand, H2, PageHero, Sectors, Wrap } from "@/components/ui";

export const metadata: Metadata = { title: "The Firm", description: introduction.body };

export default function FirmPage() {
  return (
    <>
      <PageHero crumb="The Firm" label="01 · The Firm" title={introduction.title} />
      <section className="py-16 md:py-20">
        <Wrap><p className="reveal max-w-[62ch] text-[21px] text-mute">{introduction.body}</p></Wrap>
      </section>
      {[disputes, advisory].map((s, i) => (
        <section key={s.title} className={`py-20 md:py-24 ${i ? "border-y border-line bg-cream-light" : "border-t border-line"}`}>
          <Wrap className="grid gap-7 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <div className="reveal"><H2>{s.title}</H2></div>
            <div className="reveal space-y-4">{s.paragraphs.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}</div>
          </Wrap>
        </section>
      ))}
      <ForumsBand />
      <Sectors />
      <EnquiriesBand />
    </>
  );
}
