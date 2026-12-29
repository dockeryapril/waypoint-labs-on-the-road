import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Linkedin } from "lucide-react";
import { services, type ServiceName } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";

interface ContactProps {
  service: ServiceName | "";
  onServiceChange: (service: ServiceName | "") => void;
}

export const Contact = ({ service, onServiceChange }: ContactProps) => {
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const sendingRef = useRef(false);

  async function sendInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;

    sendingRef.current = true;
    setSending(true);
    setSubmitted(false);
    setError("");

    const form = event.currentTarget;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${siteConfig.contact.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: controller.signal,
      });
      const result = await response.json();
      if (!response.ok || (result.success !== true && result.success !== "true")) {
        throw new Error("FormSubmit did not confirm the inquiry.");
      }
      setSubmitted(true);
      form.reset();
      onServiceChange("");
    } catch {
      setError("We couldn't confirm receipt of your inquiry. Please wait a moment before trying again, to avoid sending it twice.");
    } finally {
      window.clearTimeout(timeout);
      sendingRef.current = false;
      setSending(false);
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
            <a className="inline-flex items-center gap-2 text-white/85 hover:underline" href={siteConfig.contact.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="w-5 h-5" aria-hidden="true" />LinkedIn <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>
        </div>
        <div className="rounded-2xl p-6 sm:p-8 bg-card text-waypoint-navy">
          <form onSubmit={sendInquiry} className="space-y-5" aria-busy={sending}>
            <input type="hidden" name="_subject" value={`Waypoint inquiry: ${service || "General project"}`} />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_url" value="https://waypointlabsllc.com/" />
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
            <button type="submit" disabled={sending} className="w-full min-h-12 rounded-lg px-4 py-3 bg-waypoint-yellow text-waypoint-navy font-bold hover:brightness-95 disabled:opacity-60 disabled:cursor-wait">
              {sending ? "Sending…" : "Send inquiry"}
            </button>
            <p className="text-xs leading-relaxed text-foreground/75">Your inquiry will be sent to Waypoint via FormSubmit. You may be asked to verify you’re human. Please don’t include passwords or payment information.</p>
            {error && (
              <p role="alert" className="rounded-lg border border-waypoint-navy/20 bg-waypoint-navy/5 p-3 text-sm font-medium">
                {error}
              </p>
            )}
            {submitted && (
              <p role="status" className="rounded-lg border border-waypoint-navy/20 bg-waypoint-navy/5 p-3 text-sm font-medium">
                Thank you! Your inquiry has been submitted.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
