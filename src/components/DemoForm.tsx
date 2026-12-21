"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";

const INTERESTS = ["Business & Sales", "Purchase", "Inventory", "Manufacturing", "Quality", "Accounts", "HR & Payroll", "Mobile app"];
const EASE = [0.22, 1, 0.36, 1] as const;

type Status = "idle" | "sending" | "sent" | "fallback" | "error";

/**
 * "Request a demo" form. Posts to /api/contact, which e-mails the enquiry once
 * the mail settings are added on the host. Until then (or if sending fails) it
 * offers the visitor the same details as a ready-to-send e-mail.
 */
export function DemoForm({ mailTo }: { mailTo?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [interests, setInterests] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [mailHref, setMailHref] = useState<string>("");
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  // Any "Request a demo" link (href="#demo") lands here: put the cursor in the first field
  // once the smooth scroll has arrived.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href="#demo"]');
      if (a) setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 1100);
    };
    document.addEventListener("click", onClick);
    if (location.hash === "#demo") setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 600);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const toggle = (x: string) => setInterests((v) => (v.includes(x) ? v.filter((y) => y !== x) : [...v, x]));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") ?? "").trim(),
      company: String(fd.get("company") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      message: String(fd.get("message") ?? "").trim(),
      website: String(fd.get("website") ?? ""),
      interests,
    };
    const bad = {
      name: !data.name,
      company: !data.company,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email),
    };
    setErrors(bad);
    if (bad.name || bad.company || bad.email) return;

    // Same details as an e-mail, for when online sending is not available.
    if (mailTo) {
      const body = [
        `Name: ${data.name}`,
        `Company: ${data.company}`,
        `E-mail: ${data.email}`,
        `Phone: ${data.phone || "-"}`,
        `Interested in: ${interests.join(", ") || "-"}`,
        "",
        data.message,
      ].join("\n");
      setMailHref(`mailto:${mailTo}?subject=${encodeURIComponent(`NexaLink demo request - ${data.company}`)}&body=${encodeURIComponent(body)}`);
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("sent");
        formRef.current?.reset();
        setInterests([]);
      } else if (json.error === "not_configured" || json.error === "send_failed") {
        setStatus("fallback");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("fallback");
    }
  }

  const input =
    "w-full rounded-xl border bg-paper/60 px-4 py-3 text-[15px] text-ink outline-none transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-ink/35 focus:bg-white focus:shadow-[0_0_0_4px_rgba(255,91,31,0.15)]";
  const border = (k: string) => (errors[k] ? "border-signal-500" : "border-paper-line focus:border-signal-500");

  return (
    <div id="demo" className="relative scroll-mt-28 overflow-hidden rounded-3xl bg-white p-6 text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div key="sent" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: EASE }} className="flex min-h-[460px] flex-col items-center justify-center text-center">
            <svg viewBox="0 0 52 52" className="h-16 w-16" fill="none">
              <motion.circle cx="26" cy="26" r="24" stroke="#ff5b1f" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
              <motion.path d="m15 27 7 7 15-15" stroke="#ff5b1f" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.45, duration: 0.45 }} />
            </svg>
            <h3 className="mt-6 text-2xl font-semibold">Thank you - request received.</h3>
            <p className="mt-2 max-w-sm text-ink/60">We&apos;ll get back to you within one business day to set up your demo.</p>
            <button type="button" onClick={() => setStatus("idle")} className="mt-8 text-sm font-medium text-signal-600 underline-offset-4 hover:underline">
              Send another request
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" ref={formRef} onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-2xl font-semibold">Request a demo</h3>
              <span className="label text-[10px] text-ink/40">* required</span>
            </div>
            <p className="mt-1 text-sm text-ink/55">Tell us a little about your business and we&apos;ll arrange a live walkthrough.</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-ink/60">Name *</span>
                <input ref={nameRef} name="name" autoComplete="name" maxLength={120} className={`${input} ${border("name")}`} placeholder="Your name" aria-invalid={errors.name || undefined} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-ink/60">Company *</span>
                <input name="company" autoComplete="organization" maxLength={160} className={`${input} ${border("company")}`} placeholder="Company name" aria-invalid={errors.company || undefined} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-ink/60">E-mail *</span>
                <input name="email" type="email" autoComplete="email" maxLength={160} className={`${input} ${border("email")}`} placeholder="you@company.com" aria-invalid={errors.email || undefined} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-ink/60">Phone</span>
                <input name="phone" type="tel" autoComplete="tel" maxLength={40} className={`${input} ${border("phone")}`} placeholder="+91" />
              </label>
            </div>

            <fieldset className="mt-5">
              <legend className="mb-2 text-xs font-medium text-ink/60">Interested in</legend>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((x) => {
                  const on = interests.includes(x);
                  return (
                    <button
                      key={x}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(x)}
                      className={`relative overflow-hidden rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-300 ${on ? "border-ink text-white" : "border-paper-line text-ink/70 hover:border-ink/40"}`}
                    >
                      {on && <motion.span layoutId={`chip-${x}`} className="absolute inset-0 bg-ink" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.25 }} />}
                      <span className="relative">{x}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <label className="mt-5 block">
              <span className="mb-1.5 block text-xs font-medium text-ink/60">Message</span>
              <textarea name="message" rows={4} maxLength={4000} className={`${input} ${border("message")} resize-none`} placeholder="What do you make or trade, how many users, what you use today..." />
            </label>

            {/* left empty by people; bots fill it */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

            <AnimatePresence>
              {(status === "fallback" || status === "error" || Object.values(errors).some(Boolean)) && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  <div className="mt-5 rounded-xl border border-signal-500/30 bg-signal-50 px-4 py-3 text-sm text-ink/80">
                    {Object.values(errors).some(Boolean) && status === "idle" ? (
                      "Please fill in your name, company and a valid e-mail."
                    ) : status === "fallback" && mailHref ? (
                      <>
                        Online sending isn&apos;t available right now.{" "}
                        <a href={mailHref} className="font-semibold text-signal-600 underline underline-offset-2">
                          Send these details by e-mail instead
                        </a>
                        .
                      </>
                    ) : (
                      "Something went wrong. Please check the details and try again."
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button type="submit" disabled={status === "sending"} className="btn-signal mt-6 w-full justify-center !py-3.5 disabled:opacity-70">
              {status === "sending" ? (
                <>
                  <motion.span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white" animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} />
                  Sending...
                </>
              ) : (
                <>
                  Request a demo
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                    <path d="M4 10h12m-5-5 5 5-5 5" />
                  </svg>
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
