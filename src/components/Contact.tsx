import { field, site } from "@/config/site";
import { Icon } from "./Icons";
import { Reveal } from "./Reveal";
import { Logo } from "./Nav";

function Row({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="flex flex-col gap-1 border-t border-white/10 py-5 sm:flex-row sm:items-baseline sm:justify-between">
      <span className="label text-white/40">{label}</span>
      {href ? (
        <a href={href} className="text-lg text-white transition-colors hover:text-signal-400 sm:text-xl">
          {value}
        </a>
      ) : (
        <span className="text-lg text-white/80 sm:text-xl">{value}</span>
      )}
    </div>
  );
}

export function Contact() {
  const email = field(site.contact.email);
  const phone = field(site.contact.phone);
  const address = field(site.contact.address);
  const socials = site.contact.socials.map((s) => ({ label: s.label, ...field(s.href) })).filter((s) => !s.pending).map((s) => ({ label: s.label, href: s.value }));

  return (
    <section id="contact" className="sheet z-[60] overflow-hidden bg-ink pb-10 pt-24 text-white sm:pt-32">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-0 h-[560px] w-[560px] rounded-full bg-signal-500/15 blur-[150px]" />
      <div className="container-content relative">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <span className="label text-signal-400">08 · Contact</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 text-5xl font-semibold leading-[0.98] sm:text-7xl">
                See it run on <span className="text-signal-500">your</span> factory.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-7 max-w-lg text-lg leading-relaxed text-white/60">
                A walkthrough on your own products and processes, pricing, and a plan to move your teams across. We usually reply within one business day.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-wrap gap-3">
                {!email.pending && (
                  <a href={`mailto:${email.value}?subject=NexaLink%20ERP%20demo`} className="btn-signal">
                    <Icon name="mail" className="h-4 w-4" />
                    Request a demo
                  </a>
                )}
                <a href={site.brochure.href} download={site.brochure.fileName} className="btn-line border-white/20 text-white hover:border-white/50 hover:bg-white/5">
                  Download brochure
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="lg:pt-14">
              {/* Placeholder ("TODO:") values in src/config/site.ts are never shown. */}
              {!email.pending && <Row label="E-mail" value={email.value} href={`mailto:${email.value}`} />}
              {!phone.pending && <Row label="Phone" value={phone.value} href={`tel:${phone.value.replace(/\s+/g, "")}`} />}
              {!address.pending && <Row label="Office" value={address.value} />}
              <Row label="Hours" value={site.contact.hours} />
              {socials.length > 0 && (
                <div className="flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/80 transition-colors hover:border-signal-500 hover:text-white">
                      {s.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        </div>

        <footer className="mt-28">
          <div aria-hidden className="select-none overflow-hidden font-display text-[22vw] font-semibold leading-[0.8] tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.14)] lg:text-[240px]">
            NexaLink
          </div>
          <div className="mt-8 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <Logo />
            <nav className="flex flex-wrap gap-x-5 gap-y-2">
              {site.nav.map((n) => (
                <a key={n.href} href={n.href} className="text-sm text-white/50 transition-colors hover:text-white">
                  {n.label}
                </a>
              ))}
            </nav>
            <p className="text-sm text-white/40">
              © {new Date().getFullYear()} {site.company}
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
