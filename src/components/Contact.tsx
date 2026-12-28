import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, Linkedin, Github } from "lucide-react";
import { services, type ServiceName } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";

interface ContactProps {
  service: ServiceName | "";
  onServiceChange: (service: ServiceName | "") => void;
}

export const Contact = ({ service, onServiceChange }: ContactProps) => {
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  function prepareInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const subject = `Waypoint inquiry: ${service || "General project"}`;
    const body = [
      "Hello Waypoint Labs,",
      "",
      `Name: ${values.get("name")}`,
      `Email: ${values.get("email")}`,
      `Service: ${service || "Not sure yet"}`,
      `Store or website: ${values.get("store") || "Not provided"}`,
      "",
      "Project details:",
      String(values.get("details") || ""),
    ].join("\n");
    const url = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft(body);
    setCopied(false);
    setCopyFailed(false);
    window.location.href = url;
  }

  const fieldClass = "rounded-lg border border-border bg-white text-waypoint-navy px-3 py-3 w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary";

  return (
    <section id="contact" className="bg-waypoint-navy text-white px-5 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto grid gap-10 lg:gap-16 lg:grid-cols-2 items-start">
        <div>
          <p className="uppercase text-xs font-bold tracking-widest text-waypoint-yellow mb-3">Get in touch</p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">Let’s talk about your store.</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/80">Tell us about your store, the feature you need, or the dropshipping business you’d like to build. We’ll follow up to discuss your technical needs and agree on a defined scope.</p>
          <div className="mt-8 flex flex-col gap-4">
            <a className="inline-flex items-center gap-2 underline underline-offset-4 break-all text-white" href={`mailto:${siteConfig.contact.email}`}><Mail className="w-5 h-5 shrink-0" aria-hidden="true" />{siteConfig.contact.email}</a>
            <a className="inline-flex items-center gap-2 text-white/85 hover:underline" href={siteConfig.contact.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="w-5 h-5" aria-hidden="true" />LinkedIn <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
            <a className="inline-flex items-center gap-2 text-white/85 hover:underline" href={siteConfig.contact.github} target="_blank" rel="noopener noreferrer"><Github className="w-5 h-5" aria-hidden="true" />GitHub <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>
        </div>
        <div className="rounded-2xl p-6 sm:p-8 bg-card text-waypoint-navy">
          <form onSubmit={prepareInquiry} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold mb-2">Your name</label>
              <input id="name" name="name" autoComplete="name" required maxLength={120} className={fieldClass} />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold mb-2">Your email</label>
              <input type="email" id="email" name="email" autoComplete="email" required maxLength={180} className={fieldClass} />
            </div>
            <div>
              <label htmlFor="service" className="block text-sm font-semibold mb-2">What can we help with?</label>
              <select id="service" name="service" value={service} onChange={(e) => onServiceChange(e.target.value as ServiceName | "")} className={fieldClass}>
                <option value="">Not sure yet</option>
                {services.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="store" className="block text-sm font-semibold mb-2">Existing store or website (optional)</label>
              <input id="store" name="store" inputMode="url" autoComplete="url" maxLength={250} className={fieldClass} placeholder="yourstore.com" />
            </div>
            <div>
              <label htmlFor="details" className="block text-sm font-semibold mb-2">Tell us about your project</label>
              <textarea id="details" name="details" rows={4} required maxLength={1500} className={fieldClass + " resize-y"} placeholder="What would you like to improve or build?" />
            </div>
            <button type="submit" className="w-full min-h-12 rounded-lg px-4 py-3 bg-waypoint-yellow text-waypoint-navy font-bold hover:brightness-95">
              Open email draft
            </button>
            <p className="text-xs leading-relaxed text-foreground/75">This opens a message addressed to Waypoint in your email app. Review and send the email there. This site does not store or submit your inquiry.</p>
          </form>
          {draft && (
            <div className="mt-5 pt-5 border-t border-border">
              <p className="text-sm font-semibold">Your inquiry is ready. If your email app didn’t open, copy this text.</p>
              <textarea className={fieldClass + " mt-3 text-sm"} rows={5} aria-label="Prepared inquiry" readOnly value={draft} />
              <button type="button" className="mt-2 underline text-sm font-semibold" onClick={async () => {
                try { await navigator.clipboard.writeText(draft); setCopied(true); setCopyFailed(false); }
                catch { setCopyFailed(true); }
              }}>Copy inquiry text</button>
              <p className="text-sm mt-2" role="status">{copied ? "Copied. Paste it into your email and send." : copyFailed ? "Select and copy the inquiry above." : ""}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
