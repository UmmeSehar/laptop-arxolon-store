import { useState, type FormEvent } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { addMessage, getSettings } from "../api/store";
import { useToast } from "../store/toast";

export function Contact() {
  const settings = getSettings();
  const pushToast = useToast((s) => s.push);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    body: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const update = (key: keyof typeof form) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (form.name.trim().length < 3) err.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      err.email = "Enter a valid email.";
    if (form.subject.trim().length < 3) err.subject = "Add a short subject.";
    if (form.body.trim().length < 10) err.body = "Tell us a bit more (min 10 characters).";
    setErrors(err);
    if (Object.keys(err).length) return;

    addMessage({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || undefined,
      subject: form.subject.trim(),
      body: form.body.trim(),
    });
    setSent(true);
    setForm({ name: "", email: "", phone: "", subject: "", body: "" });
    pushToast("Message sent! Our team will reply within one business day.", "success");
  };

  const infoCards = [
    { icon: Phone, label: "Call us", value: settings.phone, href: `tel:${settings.phone.replace(/\s/g, "")}` },
    { icon: MessageCircle, label: "WhatsApp", value: settings.whatsapp, href: `https://wa.me/${settings.whatsapp.replace(/[^\d]/g, "")}` },
    { icon: Mail, label: "Email", value: settings.email, href: `mailto:${settings.email}` },
    { icon: Clock, label: "Opening hours", value: settings.hours },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-ink py-14 text-white md:py-20">
        <div className="container-x">
          <span className="eyebrow text-neon">Contact us</span>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl">
            Questions? We actually reply.
          </h1>
          <p className="mt-4 max-w-xl text-white/60">
            Ask about stock, pricing, warranty or get a free laptop
            recommendation — usually within an hour during shop hours.
          </p>
        </div>
      </section>

      <section className="section container-x">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          {/* Info */}
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {infoCards.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <>
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent">
                      <Icon size={19} />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-ink/45">
                        {label}
                      </p>
                      <p className="mt-0.5 text-sm font-bold">{value}</p>
                    </div>
                  </>
                );
                return href ? (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="card flex items-center gap-3.5 p-4 transition hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={label} className="card flex items-center gap-3.5 p-4">
                    {inner}
                  </div>
                );
              })}
            </div>

            <div className="card mt-4 overflow-hidden">
              <div className="relative">
                <img
                  src="/images/setup.jpg"
                  alt="Our store"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="flex items-center gap-2 text-sm font-bold">
                    <MapPin size={16} className="text-neon" /> Visit our outlet
                  </p>
                  <p className="mt-1 text-xs text-white/75">{settings.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-ink/8 bg-white p-6 md:p-8">
            <h2 className="font-display text-2xl font-bold">Send us a message</h2>
            <p className="mt-1.5 text-sm text-ink/55">
              Fill this form and management will see your message in the
              dashboard instantly.
            </p>

            {sent && (
              <div className="mt-4 rounded-xl bg-success/10 px-4 py-3 text-sm font-semibold text-success">
                ✓ Message received — we'll get back to you soon. Send another below
                anytime.
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="c-name">Name *</label>
                <input
                  id="c-name"
                  className="input"
                  value={form.name}
                  onChange={(e) => update("name")(e.target.value)}
                  placeholder="Your name"
                />
                {errors.name && <p className="field-error">{errors.name}</p>}
              </div>
              <div>
                <label className="label" htmlFor="c-email">Email *</label>
                <input
                  id="c-email"
                  type="email"
                  className="input"
                  value={form.email}
                  onChange={(e) => update("email")(e.target.value)}
                  placeholder="you@example.com"
                />
                {errors.email && <p className="field-error">{errors.email}</p>}
              </div>
              <div>
                <label className="label" htmlFor="c-phone">Phone (optional)</label>
                <input
                  id="c-phone"
                  className="input"
                  value={form.phone}
                  onChange={(e) => update("phone")(e.target.value)}
                  placeholder="0300 1234567"
                />
              </div>
              <div>
                <label className="label" htmlFor="c-subject">Subject *</label>
                <input
                  id="c-subject"
                  className="input"
                  value={form.subject}
                  onChange={(e) => update("subject")(e.target.value)}
                  placeholder="Laptop recommendation"
                />
                {errors.subject && <p className="field-error">{errors.subject}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="c-body">Message *</label>
                <textarea
                  id="c-body"
                  rows={5}
                  className="input resize-none"
                  value={form.body}
                  onChange={(e) => update("body")(e.target.value)}
                  placeholder="Tell us your budget and what you'll use the laptop for…"
                />
                {errors.body && <p className="field-error">{errors.body}</p>}
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="btn-primary w-full py-3.5">
                  <Send size={16} /> Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
