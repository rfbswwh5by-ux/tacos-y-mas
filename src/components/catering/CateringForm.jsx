import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { submitCateringInquiry } from "@/lib/server-fns";
import { EVENT_TYPES } from "@/lib/menuCategories";
import { useSite } from "@/components/site/SiteContext";

const EMPTY = {
  name: "",
  phone: "",
  email: "",
  event_date: "",
  guest_count: "",
  location: "",
  event_type: "private",
  notes: "",
};

const inputClass =
  "h-12 w-full rounded-lg border border-border bg-card px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-agave focus:outline-none focus:ring-2 focus:ring-agave/20";
const labelClass = "mb-1.5 block text-[0.6rem] font-bold uppercase tracking-[0.14em] text-muted-foreground";

export default function CateringForm() {
  const site = useSite();
  const submit = useServerFn(submitCateringInquiry);
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (form.name.trim().length < 2 || form.phone.trim().length < 7) {
      setError("Please add your name and a phone number we can reach you at.");
      return;
    }

    setStatus("saving");
    try {
      const guests = parseInt(form.guest_count, 10);
      await submit({
        data: {
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          event_date: form.event_date,
          guest_count: Number.isFinite(guests) && guests > 0 ? guests : undefined,
          location: form.location.trim(),
          event_type: form.event_type,
          notes: form.notes.trim(),
        },
      });
      setStatus("sent");
      setForm(EMPTY);
    } catch (err) {
      setStatus("idle");
      setError("That didn't send. Please try again, or call us at " + site.phone + ".");
    }
  };

  return (
    <section id="quote" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow text-chile">Request a quote</p>
          <h2 className="mt-4 text-balance text-[clamp(2rem,6vw,3.5rem)] text-foreground">
            Tell us about your event
          </h2>
          <p className="mt-5 text-[0.92rem] leading-relaxed text-ink-soft">
            The more you tell us, the faster we can come back with a real answer. We reply during
            open hours.
          </p>
          <div className="mt-8 space-y-4 border-t border-border pt-6">
            <div>
              <p className="eyebrow text-[0.55rem] text-muted-foreground">Prefer to call</p>
              <a
                href={site.phoneHref}
                className="mt-1 block font-display text-2xl text-foreground transition-colors hover:text-chile"
              >
                {site.phone}
              </a>
            </div>
            <div>
              <p className="eyebrow text-[0.55rem] text-muted-foreground">Where we cook</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                {site.address_line1}
                <br />
                {site.address_city}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          {status === "sent" ? (
            <div className="card-soft flex h-full flex-col items-center justify-center p-10 text-center">
              <CheckCircle2 className="h-10 w-10 text-agave" aria-hidden="true" strokeWidth={1.5} />
              <h3 className="mt-5 text-2xl text-foreground">Request sent</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">
                Your inquiry is in our inbox. We&rsquo;ll reach out to confirm the date, the menu and
                the details. If it&rsquo;s urgent, call {site.phone}.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="btn btn-line mt-7 text-foreground"
              >
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="card-soft p-6 sm:p-8" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="ct-name">
                    Your name *
                  </label>
                  <input
                    id="ct-name"
                    required
                    className={inputClass}
                    value={form.name}
                    onChange={update("name")}
                    placeholder="First and last"
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="ct-phone">
                    Phone *
                  </label>
                  <input
                    id="ct-phone"
                    type="tel"
                    required
                    className={inputClass}
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="(573) 000-0000"
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="ct-email">
                    Email
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    className={inputClass}
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@email.com"
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="ct-date">
                    Event date
                  </label>
                  <input
                    id="ct-date"
                    type="date"
                    className={inputClass}
                    value={form.event_date}
                    onChange={update("event_date")}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="ct-guests">
                    Guest count
                  </label>
                  <input
                    id="ct-guests"
                    type="number"
                    min="1"
                    className={inputClass}
                    value={form.guest_count}
                    onChange={update("guest_count")}
                    placeholder="75"
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="ct-type">
                    Event type
                  </label>
                  <select
                    id="ct-type"
                    className={inputClass}
                    value={form.event_type}
                    onChange={update("event_type")}
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="ct-location">
                    Location
                  </label>
                  <input
                    id="ct-location"
                    className={inputClass}
                    value={form.location}
                    onChange={update("location")}
                    placeholder="Address, venue or neighborhood"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="ct-notes">
                    Notes
                  </label>
                  <textarea
                    id="ct-notes"
                    rows={4}
                    className="w-full rounded-lg border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-agave focus:outline-none focus:ring-2 focus:ring-agave/20"
                    value={form.notes}
                    onChange={update("notes")}
                    placeholder="Menu ideas, timing, dietary needs, anything else we should know."
                  />
                </div>
              </div>

              {error && (
                <p className="mt-4 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "saving"}
                className="btn btn-solid mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "saving" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
                  </>
                ) : (
                  "Send request"
                )}
              </button>
              <p className="mt-3 text-center text-[0.65rem] leading-relaxed text-muted-foreground">
                We only use your details to answer this request.
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}