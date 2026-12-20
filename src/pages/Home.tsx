import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Headphones,
  Quote,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
  Wallet,
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import { listProducts } from "../api/store";
import { CATEGORIES, TESTIMONIALS } from "../data/seed";
import { formatPKR, salePriceOf } from "../lib/format";

const CATEGORY_IMAGES: Record<string, string> = {
  Gaming: "/images/p-tuf.jpg",
  Business: "/images/p-elitebook.jpg",
  "Student & Everyday": "/images/p-vivobook.jpg",
  "Apple MacBook": "/images/p-macbook-air.jpg",
};

const WHY_US = [
  {
    icon: BadgeCheck,
    title: "100% Genuine Stock",
    text: "Every laptop is brand new, factory sealed and verified before it ships to you.",
  },
  {
    icon: ShieldCheck,
    title: "Official Warranty",
    text: "Full manufacturer warranty with local service support on every purchase.",
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    text: "Free delivery on orders over Rs 250,000 — Lahore, Karachi, Islamabad & everywhere.",
  },
  {
    icon: Wallet,
    title: "Cash on Delivery",
    text: "Pay when it arrives. Also accept bank transfer and JazzCash payments.",
  },
  {
    icon: Headphones,
    title: "Expert Advice",
    text: "Real humans who actually use laptops — we recommend what fits, not what pays more.",
  },
  {
    icon: RotateCcw,
    title: "7-Day Easy Return",
    text: "Changed your mind? Return within 7 days in original condition, no drama.",
  },
];

const TICKER_ITEMS = [
  "100% Original Stock",
  "Free Nationwide Delivery",
  "1 Year Warranty",
  "Cash on Delivery",
  "Price Match Guarantee",
  "Open 6 Days a Week",
];

export function Home() {
  const products = listProducts();
  const deals = products.filter((p) => p.deal && p.discount > 0).slice(0, 8);
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const heroDeal = deals[0] ?? products[0];

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const categoryCount = (cat: string) =>
    products.filter((p) => p.category === cat).length;

  return (
    <>
      {/* ================= HERO ================= */}
      <section ref={heroRef} className="relative overflow-hidden bg-ink text-white">
        <motion.img
          src="/images/hero.jpg"
          alt=""
          aria-hidden
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-75 sm:object-right sm:opacity-60 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/35 sm:bg-gradient-to-r sm:from-ink sm:via-ink/90 sm:to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
        <div className="grain absolute inset-0 opacity-[0.05]" />

        <div className="container-x relative grid items-center gap-8 py-14 sm:py-20 md:gap-10 md:py-28 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="min-w-0">
            <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-neon/40 bg-neon/10 px-4 py-1.5 text-neon">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon" />
              Pakistan's Trusted Laptop Store
            </span>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl xl:text-[68px]">
              Find the laptop
              <br />
              that fits{" "}
              <span className="bg-gradient-to-r from-accent-light via-neon to-accent-light bg-clip-text text-transparent">
                your life.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              Gaming beasts, business ultrabooks and student favourites — 100%
              genuine, warranty-backed and delivered to your door. No login
              needed to browse or buy.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="btn-primary px-7 py-3.5">
                Shop All Laptops <ArrowRight size={17} />
              </Link>
              <Link to="/shop?deals=1" className="btn-outline-light px-7 py-3.5">
                View Hot Deals
              </Link>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-2 gap-4 sm:mt-12 sm:grid-cols-4 sm:gap-6">
              {[
                ["10+", "Years in Trade"],
                ["5,000+", "Happy Customers"],
                ["100%", "Genuine Stock"],
                ["4.9★", "Customer Rating"],
              ].map(([value, label]) => (
                <div key={label} className="min-w-0 border-l-2 border-neon/50 pl-3">
                  <dt className="font-display text-lg font-bold tabular-nums sm:text-xl md:text-2xl">
                    {value}
                  </dt>
                  <dd className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/50 sm:text-[11px]">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Floating deal card (mobile + desktop 3D/touch parallax) */}
          {heroDeal && (
            <motion.div
              style={{ y: cardY }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="relative w-full max-w-sm lg:ml-auto lg:w-64 will-change-transform"
            >
              <div className="animate-floaty relative z-10 rounded-2xl border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <img
                    src={heroDeal.image}
                    alt={heroDeal.name}
                    className="h-14 w-14 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-neon">
                      Deal of the week
                    </p>
                    <p className="text-clamp-2 text-sm font-bold leading-tight">
                      {heroDeal.name}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-bold tabular-nums">
                    {formatPKR(salePriceOf(heroDeal.price, heroDeal.discount))}
                  </span>
                  <span className="badge shrink-0 bg-deal text-white">
                    -{heroDeal.discount}%
                  </span>
                </div>
                <Link
                  to={`/product/${heroDeal.id}`}
                  className="mt-3 block rounded-lg bg-white py-2 text-center text-xs font-bold text-ink transition hover:bg-neon"
                >
                  Grab this deal →
                </Link>
              </div>
              <div className="pointer-events-none absolute -bottom-6 left-6 h-40 w-40 rounded-full bg-accent/40 blur-3xl" />
            </motion.div>
          )}
        </div>
      </section>

      {/* ================= TICKER ================= */}
      <div className="overflow-hidden border-y border-ink/8 bg-white py-3.5">
        <div className="flex w-max animate-marquee items-center gap-10">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map(
            (item, i) => (
              <span
                key={i}
                className="flex items-center gap-10 whitespace-nowrap text-xs font-bold uppercase tracking-[0.2em] text-ink/70"
              >
                {item}
                <span className="text-accent">✦</span>
              </span>
            )
          )}
        </div>
      </div>

      {/* ================= CATEGORIES ================= */}
      <section className="section container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Shop by category</span>
            <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
              Built for how you work & play
            </h2>
          </div>
          <Link
            to="/shop"
            className="group flex items-center gap-1.5 text-sm font-bold text-accent"
          >
            View all laptops
            <ArrowRight size={15} className="transition group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              to={`/shop?category=${encodeURIComponent(cat)}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-ink"
            >
              <img
                src={CATEGORY_IMAGES[cat]}
                alt={cat}
                loading="lazy"
                className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-110 group-hover:opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[11px] font-bold uppercase tracking-widest text-neon">
                  {categoryCount(cat)} models in stock
                </p>
                <h3 className="mt-1 flex items-center gap-2 font-display text-xl font-bold text-white">
                  {cat}
                  <ChevronRight
                    size={18}
                    className="transition group-hover:translate-x-1.5"
                  />
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= HOT DEALS ================= */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">This week's offers</span>
              <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
                Hot Deals — Updated Weekly
              </h2>
            </div>
            <Link
              to="/shop?deals=1"
              className="group flex items-center gap-1.5 text-sm font-bold text-accent"
            >
              All deals
              <ArrowRight size={15} className="transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {deals.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY US ================= */}
      <section className="relative overflow-hidden bg-ink py-16 text-white md:py-24">
        <div className="grain absolute inset-0 opacity-[0.06]" />
        <div className="absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-neon/20 blur-3xl" />

        <div className="container-x relative">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow text-neon">Why trust Arxolon</span>
            <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
              What we give you — every single order
            </h2>
            <p className="mt-4 text-white/60">
              We built Arxolon around one rule: sell only what we would buy
              ourselves. That's it.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_US.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-neon/40 hover:bg-white/[0.07]"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent to-neon shadow-lg shadow-accent/30">
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SPLIT BANNERS ================= */}
      <section className="section container-x">
        <div className="grid gap-5 lg:grid-cols-2">
          <Link
            to="/shop?category=Gaming"
            className="group relative aspect-[16/10] overflow-hidden rounded-3xl bg-ink"
          >
            <img
              src="/images/deals.jpg"
              alt="Gaming laptops"
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <span className="badge bg-neon text-ink">Gaming Collection</span>
              <h3 className="mt-3 font-display text-2xl font-bold text-white md:text-3xl">
                RTX power. Zero lag.
              </h3>
              <p className="mt-1.5 max-w-md text-sm text-white/75">
                ASUS TUF, MSI Katana and more — from Rs 400,000 with up to 11%
                off this week.
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-neon">
                Explore gaming laptops
                <ArrowRight size={15} className="transition group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <Link
            to="/shop?category=Business"
            className="group relative aspect-[16/10] overflow-hidden rounded-3xl bg-ink"
          >
            <img
              src="/images/about.jpg"
              alt="Business laptops"
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <span className="badge bg-accent text-white">Business Ready</span>
              <h3 className="mt-3 font-display text-2xl font-bold text-white md:text-3xl">
                Work anywhere. Depend on it.
              </h3>
              <p className="mt-1.5 max-w-md text-sm text-white/75">
                ThinkPad & EliteBook grade machines with on-site warranty and
                all-day battery.
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white">
                Explore business laptops
                <ArrowRight size={15} className="transition group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* ================= FEATURED ================= */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Hand-picked</span>
              <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
                Featured Picks
              </h2>
            </div>
            <Link
              to="/shop"
              className="group flex items-center gap-1.5 text-sm font-bold text-accent"
            >
              Browse everything
              <ArrowRight size={15} className="transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="section container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Real customers</span>
          <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
            What our customers say
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="card flex flex-col p-6 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <Quote size={26} className="text-accent/25" />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-ink/8 pt-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-accent to-neon font-display text-sm font-bold text-white">
                  {t.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-bold">{t.name}</p>
                  <p className="text-xs text-ink/50">{t.role}</p>
                </div>
                <span className="ml-auto flex gap-0.5">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} size={13} className="fill-gold text-gold" />
                  ))}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ================= BRANDS ================= */}
      <section className="border-y border-ink/8 bg-white py-10">
        <div className="container-x flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-ink/40">
            Official partner brands
          </span>
          {["HP", "DELL", "LENOVO", "ASUS", "MSI", "ACER", "APPLE"].map((b) => (
            <span
              key={b}
              className="font-display text-xl font-bold tracking-tight text-ink/35 transition hover:text-ink md:text-2xl"
            >
              {b}
            </span>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="section container-x">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent via-[#2a5cf0] to-neon px-7 py-12 text-center text-white md:px-16 md:py-16">
          <div className="grain absolute inset-0 opacity-10" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Not sure which laptop you need?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/80">
              Tell us your budget and usage — our team will recommend the right
              machine within minutes. Free, honest advice.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="btn-light px-7 py-3.5">
                Get Free Advice
              </Link>
              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noreferrer"
                className="btn-outline-light px-7 py-3.5"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;