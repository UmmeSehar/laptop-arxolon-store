import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Truck, BadgeCheck } from "lucide-react";
import Logo from "./Logo";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

/** Split-screen shell used by login / register / password reset. */
export function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <div className="grid min-h-[calc(100vh-72px)] lg:grid-cols-2">
      {/* Visual panel */}
      <div className="relative hidden overflow-hidden bg-ink lg:block">
        <img
          src="/images/hero.jpg"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/85 to-accent/30" />
        <div className="grain absolute inset-0 opacity-[0.06]" />

        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <Logo inverted />
          <div>
            <h2 className="max-w-md font-display text-3xl font-bold leading-tight xl:text-4xl">
              Genuine laptops, honest prices, zero stress.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
              Join thousands of students, professionals and gamers across
              Pakistan who trust Arxolon for their machines.
            </p>
            <ul className="mt-8 space-y-3.5">
              {[
                [BadgeCheck, "100% genuine, brand-new stock"],
                [Truck, "Free nationwide delivery over Rs 250,000"],
                [ShieldCheck, "Official warranty + 7-day easy returns"],
              ].map(([Icon, text], i) => {
                const I = Icon as typeof Truck;
                return (
                  <li key={i} className="flex items-center gap-3 text-sm font-semibold text-white/85">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/10">
                      <I size={16} className="text-neon" />
                    </span>
                    {text as string}
                  </li>
                );
              })}
            </ul>
          </div>
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Arxolon Laptop Store
          </p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center bg-paper px-5 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden">
            <Logo />
          </div>
          <h1 className="mt-6 font-display text-3xl font-bold lg:mt-0">{title}</h1>
          <p className="mt-2 text-sm text-ink/55">{subtitle}</p>

          <div className="mt-7">{children}</div>

          <div className="mt-6 border-t border-ink/8 pt-5 text-center text-sm text-ink/55">
            {footer}
          </div>

          <p className="mt-6 text-center text-xs text-ink/40">
            Need help?{" "}
            <Link to="/contact" className="font-bold text-accent hover:underline">
              Contact our team
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
