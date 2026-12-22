import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { firm, forums, groupLabel, offices, sectors, type Practice } from "@/lib/content";

const btnBase =
  "inline-flex min-h-12 items-center justify-center gap-2.5 border px-6 font-serif text-[13px] font-semibold uppercase leading-none tracking-[0.2em] transition-colors duration-200";

export const btn = {
  solid: `${btnBase} border-gold bg-gold text-forest-950 hover:border-gold-light hover:bg-gold-light`,
  outline: `${btnBase} border-gold text-gold hover:bg-gold hover:text-forest-950`,
  ink: `${btnBase} border-forest-950 text-forest-950 hover:bg-forest-950 hover:text-cream`,
  light: `${btnBase} border-white text-white hover:bg-white hover:text-teal`,
  muted: `${btnBase} border-[#7f8b84] text-[#bfb7a8] hover:bg-[#7f8b84] hover:text-forest-950`,
};

export function ButtonLink({ variant = "solid", className = "", ...props }: ComponentProps<typeof Link> & { variant?: keyof typeof btn }) {
  return <Link className={`${btn[variant]} ${className}`} {...props} />;
}

export function Label({ children, tone = "teal", className = "" }: { children: ReactNode; tone?: "teal" | "gold" | "white"; className?: string }) {
  const color = { teal: "text-teal", gold: "text-gold", white: "text-white" }[tone];
  return <p className={`label-caps mb-3 ${color} ${className}`}>{children}</p>;
}

export function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-6 ${className}`}>{children}</div>;
}

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`mb-[0.45em] text-[clamp(32px,4.2vw,48px)] ${className}`}>{children}</h2>;
}

export function Emblem({ size, className = "", priority = false, alt = "" }: { size: number; className?: string; priority?: boolean; alt?: string }) {
  return (
    <Image src={size > 120 ? "/img/logo-mark.png" : "/img/logo-mark-sm.png"} alt={alt} width={size} height={Math.round(size * 1.114)}
      className={className} priority={priority} />
  );
}

export function Wordmark({ small = false }: { small?: boolean }) {
  return (
    <span className="text-gold">
      <b className={`block font-display font-medium leading-none tracking-[0.04em] ${small ? "text-[22px]" : "text-[25px]"}`}>OAK &amp; THEMIS</b>
      {!small && <small className="mt-1 hidden text-[10px] sm:block uppercase leading-[1.6] tracking-[0.32em] opacity-85">{firm.descriptor}</small>}
    </span>
  );
}

export function PageHero({ crumb, label, title }: { crumb: string; label: string; title: string }) {
  return (
    <section className="relative overflow-hidden bg-forest-950 py-20 text-cream md:py-24">
      <Emblem size={420} className="pointer-events-none absolute -right-16 top-1/2 w-[420px] -translate-y-1/2 opacity-[0.09]" />
      <Wrap className="relative">
        <p className="mb-5 text-sm uppercase tracking-[0.14em] text-[#a8a08f]">
          <Link href="/" className="text-gold hover:underline">Home</Link> / {crumb}
        </p>
        <Label tone="gold">{label}</Label>
        <h1 className="max-w-[20ch] text-[clamp(38px,6vw,66px)] text-cream">{title}</h1>
      </Wrap>
    </section>
  );
}

export function PracticeCard({ p, index, href, anchor = false, cta = "Read more" }: { p: Practice; index: number; href: string; anchor?: boolean; cta?: string }) {
  const tealTop = index % 4 >= 2;
  return (
    <Link href={href} id={anchor ? p.slug : undefined} data-groups={p.groups.join(" ")}
      className={`reveal group flex scroll-mt-28 flex-col border border-gold bg-cream-light px-7 pb-6 pt-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(22,36,31,.12)] ${tealTop ? "border-t-[5px] border-t-teal" : "border-t-[5px] border-t-forest-950"}`}>
      <span className="mb-3.5 self-start border border-gold px-2.5 py-1.5 text-[11px] font-semibold uppercase leading-none tracking-[0.18em] text-gold">
        {p.groups.map((g) => groupLabel[g]).join(" · ")}
      </span>
      <h3 className="mb-1.5 text-[25px] font-semibold">{p.name}</h3>
      <p className="m-0 text-[17px] text-mute">{p.text}</p>
      <span className="mt-auto pt-4 text-xs font-semibold uppercase tracking-[0.2em] text-teal">
        {cta} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
      </span>
    </Link>
  );
}

export function ForumsBand({ id }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-24 border-t-4 border-gold bg-forest-950 py-14">
      <Wrap>
        <Label tone="gold">Forums we appear before</Label>
        <ul className="mt-4 flex flex-wrap gap-3">
          {forums.map((f) => (
            <li key={f} className="border border-gold/45 px-4 py-2.5 text-[17px] text-[#e7dfd0] transition-colors hover:border-gold hover:text-gold">{f}</li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

export function Sectors({ id }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-24 py-20 md:py-24">
      <Wrap className="grid gap-7 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div className="reveal"><H2>Sectors we have advised</H2></div>
        <ul className="reveal grid grid-cols-1 gap-x-7 gap-y-3 min-[440px]:grid-cols-2 md:grid-cols-3">
          {sectors.map((s) => (
            <li key={s} className="relative pl-5 text-[19px] before:absolute before:left-0 before:top-[0.6em] before:size-[7px] before:rotate-45 before:bg-gold">{s}</li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

export function OfficeGrid({ dark = true }: { dark?: boolean }) {
  const cell = "px-6 py-7 text-center";
  const addr = dark ? "text-[#ddd5c6]" : "text-mute";
  return (
    <div className="mt-9 grid border-y border-gold md:grid-cols-3">
      {offices.map((o, i) => (
        <div key={o.city} className={`${cell} ${i > 0 ? "border-t border-gold md:border-l md:border-t-0" : ""}`}>
          <h3 className="label-caps mb-3 text-gold">{o.city}</h3>
          <address className={`text-[17px] not-italic ${addr}`}>{o.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
        </div>
      ))}
      <div className={`${cell} border-t border-gold md:border-l md:border-t-0`}>
        <h3 className="label-caps mb-3 text-gold">Enquiries</h3>
        <address className={`text-[17px] not-italic ${addr}`}><a className="underline-offset-4 hover:text-gold hover:underline" href={`mailto:${firm.email}`}>{firm.email}</a></address>
      </div>
    </div>
  );
}

export function EnquiriesBand() {
  return (
    <section className="bg-teal py-16 text-white">
      <Wrap className="flex flex-wrap items-center justify-between gap-7">
        <div>
          <Label tone="white">Enquiries</Label>
          <p className="m-0 font-display text-[clamp(28px,4vw,44px)] leading-tight">{firm.email}</p>
        </div>
        <a className={btn.light} href={`mailto:${firm.email}`}>Email</a>
      </Wrap>
    </section>
  );
}
