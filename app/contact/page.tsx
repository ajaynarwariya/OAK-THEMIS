import type { Metadata } from "next";
import { firm, people } from "@/lib/content";
import { H2, Label, OfficeGrid, PageHero, Wrap } from "@/components/ui";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `${firm.cities.join(" · ")} · ${firm.email}`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero crumb="Contact" label="Enquiries" title={firm.cities.join(" · ")} />
      <section className="bg-forest-950 pb-20 pt-2 text-cream">
        <Wrap>
          <OfficeGrid />
          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {people.map((p) => (
              <div key={p.slug} className="border-t-[3px] border-teal bg-panel px-6 py-6 text-[#ddd5c6]">
                <b className="block font-display text-[25px] font-medium leading-tight text-cream">{p.fullName}</b>
                <p className="label-caps mb-2.5 mt-1 text-[11px] tracking-[0.3em] text-gold">{p.role}</p>
                <a className="hover:text-gold" href={`tel:${p.phone.replace(/\s/g, "")}`}>{p.phone}</a><br />
                <a className="hover:text-gold" href={`mailto:${p.email}`}>{p.email}</a>
              </div>
            ))}
          </div>
        </Wrap>
      </section>
      <section className="py-20 md:py-24">
        <Wrap className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div>
            <Label>Enquiries</Label>
            <H2 className="break-words">{firm.email}</H2>
            <p className="text-[15px] text-mute">{firm.notice}</p>
          </div>
          <EnquiryForm />
        </Wrap>
      </section>
    </>
  );
}
