import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, Linkedin, Github } from "lucide-react";
import { services, type ServiceName } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";

interface ContactProps {
  service: ServiceName | "";
  onServiceChange: (service: ServiceName | "") => void;
}

export const Contact = ({ service, onServiceChange }: ContactProps) => {
  const [submission, setSubmission] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const submitting = useRef(false);

  async function sendInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);

    submitting.current = true;
    setSubmission("sending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${siteConfig.contact.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          name: String(values.get("name") || "").trim(),
          email: String(values.get("email") || "").trim(),
          service: service || "Not sure yet",
          store: String(values.get("store") || "").trim() || "Not provided",
          details: String(values.get("details") || "").trim(),
          _subject: `Waypoint inquiry: ${service || "General project"}`,
          _template: "table",
          _url: "https://waypointlabsllc.com/#contact",
          _honey: String(values.get("_honey") || ""),
        }),
      });
      const result = await response.json() as { success?: boolean | string; message?: string };
      if (!response.ok || (result.success !== true && result.success !== "true") ||
          /activat|confirm (?:your|the) (?:email|form)|captcha/i.test(result.message || "")) {
        throw new Error("Submission could not be confirmed");
      }
      form.reset();
      onServiceChange("");
      setSubmission("sent");
    } catch {
      setSubmission("error");
    } finally {
      window.clearTimeout(timeout);
      submitting.current = false;
    }
  }

  const fieldClass = "rounded-lg border border-border bg-white text-waypoint-navy px-3 py-3 w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary";

  return (
    <section id="contact" className="bg-waypoint-navy text-white px-5 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto grid gap-10 lg:gap-16 lg:grid-cols-2 items-start">
        <div>
          <p className="uppercase text-xs font-bold tracking-widest text-waypoint-yellow mb-3">Get in touch</p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">Let’s talk about your store.</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/80">Tell us about your store, the feature you need, or the dropshipping business you’d like to build.</p>
          <div className="mt-8 flex flex-col gap-4">
            <a className="inline-flex items-center gap-2 underline underline-offset-4 break-all text-white" href={`mailto:${siteConfig.contact.email}`}><Mail className="w-5 h-5 shrink-0" aria-hidden="true" />{siteConfig.contact.email}</a>
            <a className="inline-flex items-center gap-2 text-white/85 hover:underline" href={siteConfig.contact.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="w-5 h-5" aria-hidden="true" />LinkedIn <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
            <a className="inline-flex items-center gap-2 text-white/85 hover:underline" href={siteConfig.contact.github} target="_blank" rel="noopener noreferrer"><Github className="w-5 h-5" aria-hidden="true" />GitHub <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>
        </div>
        <div className="rounded-2xl p-6 sm:p-8 bg-card text-waypoint-navy">
          <form onSubmit={sendInquiry} className="space-y-5" aria-busy={submission === "sending"}>
            <div hidden aria-hidden="true">
              <label htmlFor="website-extra">Leave this field blank</label>
              <input id="website-extra" name="_honey" type="text" tabIndex={-1} autoComplete="off" />
            </div>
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
            <button type="submit" disabled={submission === "sending"} className="w-full min-h-12 rounded-lg px-4 py-3 bg-waypoint-yellow text-waypoint-navy font-bold hover:brightness-95 disabled:opacity-60 disabled:cursor-wait">
              {submission === "sending" ? "Sending…" : "Send inquiry"}
            </button>
            <p className="text-xs leading-relaxed text-foreground/75">Your inquiry will be sent to Waypoint via FormSubmit. Please don’t include passwords or payment information.</p>
            {submission === "sent" && (
              <p role="status" className="rounded-lg border border-waypoint-navy/20 bg-waypoint-navy/5 p-3 text-sm font-medium">
                Thank you! Your inquiry has been submitted.
              </p>
            )}
            {submission === "error" && (
              <p role="alert" className="rounded-lg border border-destructive/40 p-3 text-sm">
                We couldn't confirm your submission. Your details are still here. If you're unsure whether it reached us, contact us at{" "}
                <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold underline break-all">{siteConfig.contact.email}</a>.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
