import { Link } from "react-router-dom";
import {
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from "lucide-react";
import Logo from "./Logo";
import { getSettings } from "../api/store";

const SOCIAL_LINKS = [
  { Icon: Globe, label: "Website" },
  { Icon: Share2, label: "Social" },
  { Icon: MessageCircle, label: "WhatsApp" },
] as const;

export function Footer() {
  const settings = getSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white/70">
      <div className="container-x py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo inverted />
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              Arxolon Technologies is Pakistan&apos;s trusted laptop store — 100%
              genuine stock, official warranty, honest advice and nationwide
              delivery. Gaming, business and student laptops, all in one place.
            </p>
            <div className="mt-5 flex gap-2.5">
              {SOCIAL_LINKS.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-neon hover:bg-neon hover:text-ink"
                  aria-label={label}
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                ["Home", "/"],
                ["All Laptops", "/shop"],
                ["Hot Deals", "/shop?deals=1"],
                ["My Orders", "/orders"],
                ["About Us", "/about"],
                ["Contact", "/contact"],
              ].map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="transition hover:text-neon">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">
              Categories
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                ["Gaming Laptops", "/shop?category=Gaming"],
                ["Business Laptops", "/shop?category=Business"],
                ["Student & Everyday", "/shop?category=Student+%26+Everyday"],
                ["Apple MacBook", "/shop?category=Apple+MacBook"],
              ].map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="transition hover:text-neon">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-neon" />
                {settings.address}
              </li>
              <li className="flex gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-neon" />
                <a
                  href={`tel:${settings.phone.replace(/\s/g, "")}`}
                  className="transition hover:text-white"
                >
                  {settings.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-neon" />
                <a
                  href={`mailto:${settings.email}`}
                  className="transition hover:text-white"
                >
                  {settings.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock size={16} className="mt-0.5 shrink-0 text-neon" />
                {settings.hours}
              </li>
            </ul>
          </div>
        </div>

        {/* Payment strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs md:flex-row">
          <p>
            © {year} {settings.storeName} (Arxolon Technologies). All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="badge border border-white/15 text-white/70">
              Cash on Delivery
            </span>
            <span className="badge border border-white/15 text-white/70">
              Bank Transfer
            </span>
            <span className="badge border border-white/15 text-white/70">
              JazzCash
            </span>
            <span className="badge border border-white/15 text-white/70">
              1 Year Warranty
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;