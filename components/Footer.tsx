import Link from "next/link";
import { firm, offices, practices } from "@/lib/content";
import { Emblem, Wordmark, Wrap } from "@/components/ui";

const h4 = "label-caps mb-3.5 text-[12px] tracking-[0.28em] text-gold";
const a = "text-[#ddd5c6] hover:text-gold";

export default function Footer() {
  return (
    <footer className="border-t border-gold/40 bg-forest-950 pb-7 pt-[72px] text-base text-[#bfb7a8]">
      <Wrap>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3.5"><Emblem size={46} className="w-[46px]" /><Wordmark /></Link>
            <p className="mt-5 max-w-[46ch] text-sm leading-relaxed">{firm.tagline}.</p>
          </div>
          <div>
            <h4 className={h4}>Practice</h4>
            <ul className="space-y-2">
              {practices.slice(0, 5).map((p) => <li key={p.slug}><Link className={a} href={`/practice#${p.slug}`}>{p.name}</Link></li>)}
              <li><Link className={a} href="/practice">All practice areas</Link></li>
            </ul>
          </div>
          <div>
            <h4 className={h4}>The firm</h4>
            <ul className="space-y-2">
              <li><Link className={a} href="/firm">The Firm</Link></li>
              <li><Link className={a} href="/people">People</Link></li>
              <li><Link className={a} href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className={h4}>Enquiries</h4>
            <ul className="space-y-2">
              <li><a className={a} href={`mailto:${firm.email}`}>{firm.email}</a></li>
              <li>{firm.cities.join(" · ")}</li>
              {offices.map((o) => <li key={o.city}>{o.city} · {o.lines[0]}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-gold/25 pt-5 text-sm">
          <span>&copy; {firm.legalName}</span>
          <span className="max-w-[60ch] leading-relaxed">{firm.notice}</span>
        </div>
      </Wrap>
    </footer>
  );
}
