import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Handshake,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Target,
} from "lucide-react";
import { getSettings } from "../api/store";

const VALUES = [
  {
    icon: BadgeCheck,
    title: "Genuine or nothing",
    text: "We source directly from authorised distributors. Every serial number is verifiable, every box factory sealed.",
  },
  {
    icon: Handshake,
    title: "Honest advice",
    text: "If a cheaper laptop fits your needs better, we'll tell you. We build relationships, not one-time sales.",
  },
  {
    icon: HeartHandshake,
    title: "After-sale care",
    text: "Warranty claims are handled by our own team — you never get sent in circles between service centres.",
  },
  {
    icon: Target,
    title: "Fair pricing",
    text: "Market-checked prices every week. Find it cheaper elsewhere? We'll match it.",
  },
];

export function About() {
  const settings = getSettings();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink py-16 text-white md:py-24">
        <img
          src="/images/about.jpg"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/50" />
        <div className="container-x relative">
          <span className="eyebrow text-neon">About Arxolon</span>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl">
            We sell laptops we'd use ourselves.
          </h1>
          <p className="mt-4 max-w-xl text-white/65">
            From a small counter in Lahore to thousands of happy customers
            nationwide — Arxolon was built on one promise: genuine machines,
            fair prices, real support.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section container-x">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <img
                src="/images/setup.jpg"
                alt="Arxolon workspace"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 hidden rounded-2xl bg-accent px-6 py-5 text-white shadow-2xl md:block">
              <p className="font-display text-3xl font-bold">10+</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
                Years of trade
              </p>
            </div>
          </div>

          <div>
            <span className="eyebrow">Our story</span>
            <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
              A store built for people who were tired of being misled
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink/65 md:text-base">
              <p>
                Most laptop shoppers in Pakistan have the same story: they walk
                into a shop, get pushed whatever has the highest margin, and find
                out later it was an imported refurbished unit. Arxolon exists
                because we lived that too.
              </p>
              <p>
                We started with a simple rule — <strong className="text-ink">sell only what we
                would buy for our own family</strong>. Brand-new sealed stock,
                official warranty, transparent pricing and post-sale support that
                actually picks up the phone.
              </p>
              <p>
                Today students, engineers, gaming squads and businesses across
                Pakistan order from us with confidence — because every order goes
                through the same checklist, whether it's worth 180,000 or
                1,500,000 rupees.
              </p>
            </div>
            <Link to="/shop" className="btn-primary mt-7 px-7 py-3.5">
              Explore our laptops <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-14">
        <div className="container-x grid grid-cols-2 gap-6 md:grid-cols-4">
          {[
            ["5,000+", "Laptops delivered"],
            ["4.9/5", "Average rating"],
            ["100%", "Genuine stock"],
            ["48 hrs", "Service turnaround"],
          ].map(([value, label]) => (
            <div key={label} className="border-l-4 border-accent pl-5">
              <p className="font-display text-3xl font-bold md:text-4xl">{value}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-ink/45">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Why trust us</span>
          <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
            The Arxolon standard
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {VALUES.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="card p-6 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent to-neon text-white shadow-lg shadow-accent/25">
                <Icon size={22} />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Warranty promise */}
      <section className="bg-ink py-16 text-white">
        <div className="container-x grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <span className="eyebrow text-neon">Peace of mind</span>
            <h2 className="mt-2 font-display text-3xl font-bold">
              Warranty & returns, without the fine print
            </h2>
          </div>
          <div className="grid gap-5 lg:col-span-2 sm:grid-cols-2">
            {[
              [ShieldCheck, "1-Year Official Warranty", "Every laptop carries full manufacturer warranty with local service coverage."],
              [Lightbulb, "7-Day Easy Return", "Not the right machine? Return it within 7 days in original condition."],
              [BadgeCheck, "Pre-shipment QC", "Battery health, screen, keyboard and ports are tested before dispatch."],
              [Handshake, "Dedicated Support", "One WhatsApp number for order updates, claims and accessories."],
            ].map(([Icon, title, text]) => {
              const I = Icon as typeof ShieldCheck;
              return (
                <div
                  key={title as string}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
                >
                  <I size={22} className="text-neon" />
                  <h3 className="mt-3 font-display font-bold">{title as string}</h3>
                  <p className="mt-1.5 text-sm text-white/55">{text as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section container-x text-center">
        <h2 className="font-display text-3xl font-bold md:text-4xl">
          Ready to find your next laptop?
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-ink/55">
          Browse the full catalog or message us for a free recommendation based
          on your budget.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/shop" className="btn-primary px-7 py-3.5">
            Shop All Laptops
          </Link>
          <Link to="/contact" className="btn-outline px-7 py-3.5">
            Talk to {settings.storeName}
          </Link>
        </div>
      </section>
    </>
  );
}

export default About;
