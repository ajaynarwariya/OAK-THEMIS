import Image from "next/image";
import Link from "next/link";
import { advisory, disputes, firm, introduction, people, practices } from "@/lib/content";
import { ButtonLink, Emblem, EnquiriesBand, ForumsBand, H2, Label, OfficeGrid, PracticeCard, Sectors, Wrap } from "@/components/ui";

export default function Home() {
  return (
    <>
      {/* Hero: the profile cover */}
      <section className="relative overflow-hidden bg-forest-950 text-cream before:pointer-events-none before:absolute before:inset-[22px] before:border before:border-gold/55 after:pointer-events-none after:absolute after:inset-[30px] after:border after:border-gold/20">
        <Wrap className="grid items-center gap-12 py-[70px] md:min-h-[calc(100svh-84px)] md:max-h-[900px] md:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Label tone="gold">{firm.descriptor}</Label>
            <h1 className="text-[clamp(38px,6vw,66px)] text-cream">
              Litigation and advisory counsel before courts and tribunals <em className="text-gold">across India</em>
            </h1>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <ButtonLink href="/practice">Our practice</ButtonLink>
              <ButtonLink href="/contact" variant="outline">Contact</ButtonLink>
            </div>
          </div>
          <Emblem size={420} priority alt="Oak & Themis emblem: Themis, blindfolded, with the scales of justice"
            className="order-first w-[200px] animate-rise justify-self-start md:order-none md:w-[420px] md:justify-self-center" />
        </Wrap>
      </section>
      <div className="bg-forest-950 px-6 pb-[52px]">
        <ul className="mx-auto flex max-w-[1200px] flex-wrap justify-around gap-x-8 gap-y-2.5 border-t-[3px] border-teal bg-panel px-6 py-5 text-[15px] font-medium uppercase leading-none tracking-[0.4em] text-[#e7dfd0]">
          {firm.cities.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </div>

      {/* Introduction */}
      <section className="py-20 md:py-24">
        <Wrap className="grid gap-7 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div className="reveal"><Label>{introduction.label}</Label><H2>{introduction.title}</H2></div>
          <div className="reveal">
            <p className="mb-6 text-[21px] text-mute">{introduction.body}</p>
            <ButtonLink href="/firm" variant="ink">About the firm</ButtonLink>
          </div>
        </Wrap>
        <Wrap className="mt-10 grid gap-7 md:grid-cols-2">
          {[disputes, advisory].map((s, i) => (
            <div key={s.title} className={`reveal border border-line bg-cream-light p-7 ${i ? "border-t-4 border-t-teal" : "border-t-4 border-t-forest-950"}`}>
              <Label>{s.title}</Label>
              <p className="m-0 text-mute">{s.paragraphs[0].split(". ")[0]}.</p>
            </div>
          ))}
        </Wrap>
      </section>

      {/* Practice areas */}
      <section className="border-t border-line bg-cream-light py-20 md:py-24">
        <Wrap>
          <Label>What we do</Label>
          <H2>Practice areas &amp; background</H2>
          <div className="mt-11 grid gap-5 md:grid-cols-2">
            {practices.map((p, i) => <PracticeCard key={p.slug} p={p} index={i} href={`/practice#${p.slug}`} />)}
          </div>
        </Wrap>
      </section>

      <ForumsBand />
      <Sectors />

      {/* Partners */}
      <section className="border-t border-line bg-cream-light py-20 md:py-24">
        <Wrap>
          <Label>Partner profiles</Label>
          <H2>The people behind your matters</H2>
          <div className="mt-11 grid gap-7 lg:grid-cols-2">
            {people.map((p) => (
              <Link key={p.slug} href={`/people#${p.slug}`}
                className="reveal grid gap-5 border border-line bg-cream-light p-5 transition-shadow hover:shadow-[0_14px_30px_rgba(22,36,31,.12)] sm:grid-cols-[150px_1fr]">
                <Image src={p.photo} alt={p.fullName} width={292} height={380} className="h-[280px] w-full border border-gold object-cover object-top sm:h-[190px] sm:w-[150px]" />
                <div>
                  <p className="label-caps mb-2 text-xs text-teal">{p.role}</p>
                  <h3 className="mb-2 text-[25px] font-semibold">{p.name}</h3>
                  <p className="m-0 text-base text-mute">{p.bio[0].split(". ")[0]}.</p>
                </div>
              </Link>
            ))}
          </div>
        </Wrap>
      </section>

      {/* Offices */}
      <section className="bg-forest-950 py-20 text-cream md:py-24">
        <Wrap>
          <Label tone="gold">Enquiries</Label>
          <H2 className="text-cream">{firm.cities.join(" · ")}</H2>
          <OfficeGrid />
        </Wrap>
      </section>

      <EnquiriesBand />
    </>
  );
}
