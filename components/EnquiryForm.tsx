"use client";

import { useId, useState, type FormEvent } from "react";
import { firm, practices } from "@/lib/content";
import { btn } from "@/components/ui";

type Status = { kind: "idle" | "sending" | "sent" | "fallback" | "error"; text?: string };

const labelCls = "label-caps mb-1.5 block text-xs tracking-[0.2em] text-teal";
const fieldCls =
  "w-full min-h-12 border border-line bg-cream-light px-3.5 py-3 text-[17px] leading-snug text-ink focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/25";

export default function EnquiryForm() {
  const id = useId(); // unique ids: hidden pages stay mounted when navigating
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        form.reset();
        setStatus({ kind: "sent", text: "Thank you. Your enquiry has been sent." });
        return;
      }
      if (res.status === 503) {
        // Email delivery isn't configured on this server: hand over to the visitor's email app.
        const body = `Name: ${data.name}\nOrganisation: ${data.org || "-"}\nEmail: ${data.email}\nPhone: ${data.phone || "-"}\nOffice: ${data.office}\nArea: ${data.area}\n\n${data.message}`;
        location.href = `mailto:${firm.email}?subject=${encodeURIComponent(`Enquiry: ${data.area}`)}&body=${encodeURIComponent(body)}`;
        setStatus({ kind: "fallback", text: `Your email app should open with the enquiry filled in. If it doesn't, please write to ${firm.email}.` });
        return;
      }
      const err = await res.json().catch(() => ({}));
      setStatus({ kind: "error", text: err.error || `Something went wrong. Please write to ${firm.email}.` });
    } catch {
      setStatus({ kind: "error", text: `The enquiry could not be sent. Please write to ${firm.email}.` });
    }
  }

  const f = (name: string) => `${id}-${name}`;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4.5 sm:grid-cols-2">
      <div><label className={labelCls} htmlFor={f("name")}>Name</label><input className={fieldCls} id={f("name")} name="name" required autoComplete="name" /></div>
      <div><label className={labelCls} htmlFor={f("org")}>Organisation</label><input className={fieldCls} id={f("org")} name="org" autoComplete="organization" /></div>
      <div><label className={labelCls} htmlFor={f("email")}>Email</label><input className={fieldCls} id={f("email")} name="email" type="email" required autoComplete="email" /></div>
      <div><label className={labelCls} htmlFor={f("phone")}>Phone</label><input className={fieldCls} id={f("phone")} name="phone" type="tel" autoComplete="tel" /></div>
      <div>
        <label className={labelCls} htmlFor={f("office")}>Nearest office</label>
        <select className={fieldCls} id={f("office")} name="office">{firm.cities.map((c) => <option key={c}>{c}</option>)}</select>
      </div>
      <div>
        <label className={labelCls} htmlFor={f("area")}>Area</label>
        <select className={fieldCls} id={f("area")} name="area">{practices.map((p) => <option key={p.slug}>{p.name}</option>)}</select>
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls} htmlFor={f("message")}>Message</label>
        <textarea className={`${fieldCls} min-h-[150px] resize-y`} id={f("message")} name="message" required />
      </div>
      {/* Honeypot: real visitors never see or fill this */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="sm:col-span-2">
        <button type="submit" disabled={status.kind === "sending"} className={`${btn.ink} disabled:opacity-60`}>
          {status.kind === "sending" ? "Sending…" : "Send enquiry"}
        </button>
      </div>
      {status.text && (
        <p role="status" className={`m-0 border-l-[3px] bg-cream-light px-4 py-3.5 sm:col-span-2 ${status.kind === "error" ? "border-[#a4442f]" : "border-teal"}`}>{status.text}</p>
      )}
    </form>
  );
}
