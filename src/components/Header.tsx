import { useState, type FormEvent } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  KeyRound,
  Lock,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  ShoppingBag,
  User,
  X,
  Mail,
  MapPin,
} from "lucide-react";
import Logo from "./Logo";
import { cartCount, useCart } from "../store/cart";
import { useUI } from "../store/ui";
import { useAuth } from "../store/auth";
import { useToast } from "../store/toast";
import { getSettings, isAdminUnlocked, unlockAdmin } from "../api/store";
import { cx } from "../lib/format";

const NAV = [
  { label: "Home", to: "/" },
  { label: "All Laptops", to: "/shop" },
  { label: "Gaming", to: "/shop?category=Gaming" },
  { label: "Business", to: "/shop?category=Business" },
  { label: "MacBook", to: "/shop?category=Apple+MacBook" },
  { label: "Hot Deals", to: "/shop?deals=1" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const items = useCart((s) => s.items);
  const count = cartCount(items);
  const setCartOpen = useUI((s) => s.setCartOpen);
  const mobileMenuOpen = useUI((s) => s.mobileMenuOpen);
  const setMobileMenuOpen = useUI((s) => s.setMobileMenuOpen);
  const user = useAuth((s) => s.user);
  const pushToast = useToast((s) => s.push);
  const settings = getSettings();
  const [query, setQuery] = useState("");

  // Management modal state
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [adminError, setAdminError] = useState("");

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    navigate(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : "/shop");
    setMobileMenuOpen(false);
  };

  const isActive = (to: string) => {
    const path = to.split("?")[0];
    if (path === "/") return location.pathname === "/";
    return location.pathname === path;
  };

  const goAdmin = () => {
    setAdminOpen(false);
    setAdminPassword("");
    setAdminError("");
    setMobileMenuOpen(false);
    navigate("/admin");
  };

  const openManage = () => {
    if (isAdminUnlocked()) return goAdmin();
    setMobileMenuOpen(false);
    setAdminOpen(true);
  };

  const handleUnlock = () => {
    if (isAdminUnlocked()) return goAdmin();
    if (unlockAdmin(adminPassword)) {
      pushToast("Welcome to the Arxolon management dashboard.", "success");
      goAdmin();
    } else {
      setAdminError("Incorrect management password.");
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40">
        {/* Announcement bar */}
        <div className="hidden bg-ink text-white/80 md:block">
          <div className="container-x flex h-9 items-center justify-between text-xs font-semibold">
            <div className="flex items-center gap-5">
              <a
                href={`tel:${settings.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-1.5 transition hover:text-white"
              >
                <Phone size={13} className="text-neon" /> {settings.phone}
              </a>
              <span className="hidden items-center gap-1.5 lg:flex">
                <Mail size={13} className="text-neon" /> {settings.email}
              </span>
              <span className="hidden items-center gap-1.5 lg:flex">
                <MapPin size={13} className="text-neon" /> Free delivery over{" "}
                {settings.freeDeliveryOver.toLocaleString("en-US")} Rs
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/orders" className="transition hover:text-white">
                Track Order
              </Link>
              <span className="text-white/30">|</span>
              <span className="text-neon">100% Genuine · 1 Year Warranty</span>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div className="border-b border-ink/8 bg-white/95 backdrop-blur-md">
          <div className="container-x flex h-16 items-center gap-2 md:h-[72px] md:gap-4">
            <Logo />

            {/* Desktop nav */}
            <nav className="ml-2 hidden flex-1 items-center gap-1 xl:flex">
              {NAV.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={cx(
                    "whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition",
                    isActive(item.to)
                      ? "bg-ink text-white"
                      : "text-ink/65 hover:bg-paper hover:text-ink"
                  )}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Search */}
            <form onSubmit={submitSearch} className="relative ml-auto hidden lg:block xl:ml-0">
              <Search
                size={16}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/35"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search laptops, brands…"
                className="w-44 rounded-full border border-ink/10 bg-paper py-2.5 pl-10 pr-4 text-sm outline-none transition-all placeholder:text-ink/40 focus:w-56 focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/10 xl:w-52"
              />
            </form>

            {/* Actions: Sign in → Cart → Manage (corner) */}
            <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
              <Link
                to={user ? "/orders" : "/login"}
                className="hidden h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-ink/10 px-2.5 text-xs font-semibold text-ink/70 transition hover:border-ink/30 hover:text-ink sm:flex"
                title={user ? "My Orders" : "Sign in"}
              >
                <User size={15} />
                <span className="hidden md:inline">
                  {user ? user.name.split(" ")[0] : "Sign in"}
                </span>
              </Link>

              <button
                onClick={() => setCartOpen(true)}
                className="relative flex h-9 items-center gap-1.5 rounded-full bg-ink px-3.5 text-xs font-semibold text-white transition hover:bg-ink-700"
                aria-label="Open cart"
              >
                <ShoppingBag size={15} />
                <span className="hidden md:inline">Cart</span>
                {count > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-deal px-1 text-[11px] font-bold text-white ring-2 ring-white">
                    {count}
                  </span>
                )}
              </button>

              <button
                onClick={openManage}
                className="hidden h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-ink/10 bg-white px-3 text-xs font-semibold text-ink transition hover:border-ink/30 hover:bg-paper sm:flex"
                title="Management access"
                aria-label="Management access"
              >
                {isAdminUnlocked() ? (
                  <ShieldCheck size={15} className="text-accent" />
                ) : (
                  <Lock size={14} />
                )}
                <span>Manage</span>
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="grid h-9 w-9 place-items-center rounded-full border border-ink/10 text-ink transition hover:border-ink/30 xl:hidden"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="border-t border-ink/8 bg-white px-4 pb-5 pt-4 shadow-lg xl:hidden">
              <form onSubmit={submitSearch} className="relative mb-4">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/35"
                />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search laptops, brands…"
                  className="input rounded-full pl-10"
                />
              </form>
              <nav className="grid grid-cols-2 gap-2">
                {NAV.map((item) => (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cx(
                      "rounded-xl px-4 py-3 text-sm font-semibold transition",
                      isActive(item.to)
                        ? "bg-ink text-white"
                        : "bg-paper text-ink/75 hover:text-ink"
                    )}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
              <div className="mt-3 flex items-center gap-2">
                <Link
                  to={user ? "/orders" : "/login"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-outline flex-1 py-2.5 text-sm"
                >
                  {user ? `My Orders (${user.name.split(" ")[0]})` : "Sign in / Register"}
                </Link>
                <button
                  type="button"
                  onClick={openManage}
                  className="btn-outline px-4 py-2.5 text-sm"
                >
                  {isAdminUnlocked() ? (
                    <ShieldCheck size={15} className="text-accent" />
                  ) : (
                    <Lock size={15} />
                  )}
                  Manage
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Management Password Modal (full centered) */}
      <AnimatePresence>
        {adminOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAdminOpen(false)}
              className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            >
              <div className="pointer-events-auto max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto overflow-x-hidden rounded-3xl bg-white shadow-2xl">
                <div className="relative bg-ink px-5 sm:px-6 pb-7 pt-6 text-white">
                  <button
                    onClick={() => setAdminOpen(false)}
                    className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
                    aria-label="Close"
                  >
                    <X size={15} />
                  </button>
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-accent to-neon shadow-lg shadow-accent/40">
                    <KeyRound size={22} />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold">
                    Management Access
                  </h3>
                  <p className="mt-1 text-sm text-white/60">
                    Enter the admin password to manage stock, deals and orders.
                  </p>
                </div>

                <div className="min-w-0 px-5 sm:px-6 py-6">
                  <label className="label" htmlFor="header-admin-pw">
                    Admin Password
                  </label>
                  <input
                    id="header-admin-pw"
                    type="password"
                    autoFocus
                    value={adminPassword}
                    onChange={(e) => {
                      setAdminPassword(e.target.value);
                      setAdminError("");
                    }}
                    onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
                    placeholder="••••••••"
                    className="input w-full min-w-0"
                  />
                  {adminError && <p className="field-error">{adminError}</p>}
                  <button
                    onClick={handleUnlock}
                    className="btn-primary mt-4 w-full py-3"
                  >
                    <Lock size={15} /> Unlock Dashboard
                  </button>
                  <p className="mt-3 text-center text-xs text-ink/40">
                    Default password: <strong>arxolon@2026</strong> — change it in
                    dashboard settings.
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Header;