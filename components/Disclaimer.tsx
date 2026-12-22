"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { firm } from "@/lib/content";
import { Emblem, btn } from "@/components/ui";

const KEY = "ot-disclaimer";

// Whether the visitor has agreed, kept in localStorage (absent or blocked storage = not agreed).
const listeners = new Set<() => void>();
const store = {
  subscribe(cb: () => void) { listeners.add(cb); return () => listeners.delete(cb); },
  agreed() { try { return localStorage.getItem(KEY) === "agreed"; } catch { return false; } },
  agree() { try { localStorage.setItem(KEY, "agreed"); } catch {} listeners.forEach((cb) => cb()); },
};
let agreedThisSession = false;

// Bar Council of India notice, shown on the first visit until the visitor agrees.
export default function Disclaimer() {
  // On the server the notice is not rendered; the browser decides on hydration.
  const open = useSyncExternalStore(store.subscribe, () => !agreedThisSession && !store.agreed(), () => false);
  const agreeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) agreeRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const agree = () => {
    agreedThisSession = true; // also closes it when storage is unavailable
    store.agree();
  };

  return (
    <div data-disclaimer-open className="fixed inset-0 z-[90] flex items-center justify-center bg-[rgba(5,18,15,.82)] p-5">
      <div role="dialog" aria-modal="true" aria-labelledby="disclaimer-title"
        className="max-h-[90vh] w-full max-w-[680px] overflow-y-auto border border-gold bg-forest-950 px-9 py-10 text-[#ddd5c6] outline outline-1 -outline-offset-8 outline-gold/30">
        <Emblem size={64} className="mx-auto mb-3.5 w-16" />
        <h2 id="disclaimer-title" className="mb-4 text-center text-[30px] tracking-[0.06em] text-gold">Disclaimer</h2>
        <p>{firm.notice}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3.5">
          <button ref={agreeRef} className={btn.solid} onClick={agree}>I agree</button>
          <button className={btn.muted}
            onClick={() => { location.href = "https://www.google.com/"; }}>Leave</button>
        </div>
      </div>
    </div>
  );
}
