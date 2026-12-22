import type { Metadata } from "next";
import Image from "next/image";
import { people } from "@/lib/content";
import { EnquiriesBand, PageHero, Wrap } from "@/components/ui";

export const metadata: Metadata = {
  title: "People",
  description: `Partner profiles: ${people.map((p) => p.name).join(" and ")}.`,
};

export default function PeoplePage() {
  return (
    <>
      <PageHero crumb="People" label="03 · People" title="The people behind your matters" />
      <section className="pt-6">
        <Wrap>
          {people.map((p) => (
            <article key={p.slug} id={p.slug}
              className="reveal grid scroll-mt-24 gap-6 border-b border-line py-[72px] last:border-b-0 md:grid-cols-[280px_1fr] md:gap-12">
              <div className="max-w-[260px] md:max-w-none">
                <Image src={p.photo} alt={p.fullName} width={292} height={380} className="aspect-[3/4] w-full border border-gold object-cover object-top" />
                <div className="mt-4 text-base leading-[1.8]">
                  <a className="text-teal hover:underline" href={`tel:${p.phone.replace(/\s/g, "")}`}>{p.phone}</a><br />
                  <a className="text-teal hover:underline" href={`mailto:${p.email}`}>{p.email}</a>
                </div>
              </div>
              <div>
                <p className="label-caps text-teal">{p.role}</p>
                <h2 className="mb-2 text-[clamp(32px,4.2vw,48px)]">{p.fullName}</h2>
                <p className="mb-5 italic text-mute">{p.education}</p>
                <div className="space-y-4">{p.bio.map((b) => <p key={b.slice(0, 40)}>{b}</p>)}</div>
                <div className="mt-7 grid gap-x-7 gap-y-4 md:grid-cols-2">
                  {p.matters.map((m) => (
                    <div key={m.title} className="border-l-[3px] border-gold py-0.5 pl-4">
                      <b className="block text-lg">{m.title}</b>
                      <span className="text-base text-mute">{m.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </Wrap>
      </section>
      <EnquiriesBand />
    </>
  );
}
