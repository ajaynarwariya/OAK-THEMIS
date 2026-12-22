"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { firm, forums, nav, people, practices, sectors } from "@/lib/content";
import { Emblem, Wordmark } from "@/components/ui";

const Icon = {
  search: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden className="size-[22px]"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>,
  menu: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden className="size-[22px]"><path d="M3 7h18M3 12h18M3 17h18" /></svg>,
  close: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden className="size-[22px]"><path d="M5 5l14 14M19 5 5 19" /></svg>,
};
const iconBtn = "grid size-11 place-items-center text-gold";

type Item = { t: string; d: string; u: string; k: "practice" | "people" | "page" };

// Search entries use the profile's own wording.
const INDEX: Item[] = [
  ...practices.map((p) => ({ t: p.name, d: p.text, u: `/practice#${p.slug}`, k: "practice" as const })),
  ...people.map((p) => ({ t: p.fullName, d: `${p.role} · ${p.bio[0]}`, u: `/people#${p.slug}`, k: "people" as const })),
  ...people.flatMap((p) => p.matters.map((m) => ({ t: m.title, d: m.text, u: `/people#${p.slug}`, k: "people" as const }))),
  { t: "The Firm", d: "Litigation and advisory counsels across courts and tribunals in India", u: "/firm", k: "page" },
  { t: "Forums we appear before", d: forums.join(" · "), u: "/practice#forums", k: "page" },
  { t: "Sectors we have advised", d: sectors.join(" · "), u: "/practice#sectors", k: "page" },
  { t: "Enquiries", d: `${firm.cities.join(" · ")} · ${firm.email}`, u: "/contact", k: "page" },
];

function lockScroll(on: boolean) {
  document.body.style.overflow = on ? "hidden" : "";
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const [scope, setScope] = useState<"all" | Item["k"]>("all");
  const inputRef = useRef<HTMLInputElement>(null);
  const ids = useId();

  // Close overlays whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setSearchOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    lockScroll(menuOpen || searchOpen);
    if (searchOpen) inputRef.current?.focus();
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setSearchOpen(false); setMenuOpen(false); }
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      const blocked = document.querySelector("[data-disclaimer-open]");
      if (e.key === "/" && !["input", "textarea", "select"].includes(tag) && !blocked) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  const hits = useMemo(() => {
    const term = q.trim().toLowerCase();
    return INDEX.filter((i) => (scope === "all" || i.k === scope) && (!term || `${i.t} ${i.d}`.toLowerCase().includes(term)));
  }, [q, scope]);

  const navLinks = (big: boolean) =>
    nav.map((n) => {
      const active = pathname === n.href;
      return big ? (
        <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}
          className="border-b border-gold/25 py-3 font-display text-[34px] leading-tight hover:text-gold aria-[current=page]:text-gold">{n.label}</Link>
      ) : (
        <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}
          className="border-b border-transparent py-2 text-sm font-medium uppercase leading-none tracking-[0.16em] text-[#e9e1d2] transition-colors hover:border-gold hover:text-gold aria-[current=page]:border-gold aria-[current=page]:text-gold">{n.label}</Link>
      );
    });

  return (
    <>
      <a href="#main" className="absolute -left-[999px] top-2 z-[100] bg-gold px-3.5 py-2 text-forest-950 focus:left-2">Skip to content</a>
      <header className={`sticky top-0 z-40 border-b border-gold/35 bg-forest-950 transition-shadow ${scrolled ? "shadow-[0_6px_24px_rgba(0,0,0,.28)]" : ""}`}>
        <div className="mx-auto flex h-[84px] max-w-[1200px] items-center justify-between gap-5 px-6">
          <Link href="/" className="flex items-center gap-3.5" aria-label={`${firm.name} home`}>
            <Emblem size={46} className="w-[46px]" priority />
            <Wordmark />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">{navLinks(false)}</nav>
          <div className="flex gap-1">
            <button className={iconBtn} onClick={() => setSearchOpen(true)} aria-label="Search the site">{Icon.search}</button>
            <button className={`${iconBtn} lg:hidden`} onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen} aria-controls={`${ids}-drawer`}>{Icon.menu}</button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div id={`${ids}-drawer`} aria-hidden={!menuOpen} inert={!menuOpen}
        className={`fixed inset-0 z-[60] flex flex-col bg-forest-950 p-6 text-cream transition-[transform,visibility] duration-300 ${menuOpen ? "visible translate-x-0" : "invisible translate-x-full"}`}>
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3"><Emblem size={40} className="w-10" /><Wordmark small /></Link>
          <button className={iconBtn} onClick={() => setMenuOpen(false)} aria-label="Close menu">{Icon.close}</button>
        </div>
        <nav aria-label="Mobile" className="mt-10 flex flex-col">{navLinks(true)}</nav>
        <div className="mt-auto text-[15px] text-[#bfb7a8]">
          {firm.cities.join(" · ")}<br /><a href={`mailto:${firm.email}`} className="hover:text-gold">{firm.email}</a>
        </div>
      </div>

      {/* Site search */}
      {searchOpen && (
        <div role="dialog" aria-modal="true" aria-label="Site search" className="fixed inset-0 z-[70] overflow-y-auto bg-forest-950/[.97] px-6 pb-10 pt-[12vh]">
          <button className={`${iconBtn} absolute right-5 top-5`} onClick={() => setSearchOpen(false)} aria-label="Close search">{Icon.close}</button>
          <div className="mx-auto max-w-[820px]">
            <p className="label-caps mb-3 text-gold">Search {firm.name}</p>
            <div className="flex flex-wrap items-center gap-3 border-b border-gold">
              <input ref={inputRef} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Practice, forum or name"
                aria-label="Search terms" autoComplete="off"
                className="min-w-0 flex-1 bg-transparent py-3 font-display text-[clamp(24px,4vw,38px)] text-cream outline-none placeholder:text-[#7f8b84]" />
              <select value={scope} onChange={(e) => setScope(e.target.value as typeof scope)} aria-label="Search in"
                className="mb-2 min-h-11 border border-gold/50 bg-panel px-2.5 text-base text-cream">
                <option value="all">Everything</option><option value="practice">Practice areas</option>
                <option value="people">People</option><option value="page">Pages</option>
              </select>
            </div>
            <ul className="mt-6">
              {hits.length ? hits.map((i) => (
                <li key={i.t + i.u} data-k={i.k}>
                  <Link href={i.u} onClick={() => setSearchOpen(false)} className="group block border-b border-gold/20 py-4 text-cream">
                    <b className="block font-display text-2xl font-medium leading-tight group-hover:text-gold">{i.t}</b>
                    <span className="line-clamp-2 text-[15px] text-[#a9b2ac]">{i.d}</span>
                  </Link>
                </li>
              )) : <li className="py-4 text-[15px] text-[#a9b2ac]">No matches. Try a forum, statute or practice, such as &ldquo;NCLT&rdquo; or &ldquo;trade mark&rdquo;.</li>}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
