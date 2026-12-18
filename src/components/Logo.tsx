import { Link } from "react-router-dom";

interface LogoProps {
  inverted?: boolean;
  compact?: boolean;
  className?: string;
}

/** Arxolon brand mark — stylized "A" built from a laptop silhouette. */
export function Logo({ inverted = false, compact = false, className = "" }: LogoProps) {
  return (
    <Link to="/" className={`group flex items-center gap-2.5 ${className}`}>
      <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-accent via-[#4f7cff] to-neon shadow-lg shadow-accent/30 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-white" fill="none" aria-hidden>
          <path
            d="M4.5 16.5 L12 4.5 L19.5 16.5"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.4 12.8 h7.2"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M3 19.5 h18"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            opacity="0.65"
          />
        </svg>
      </span>
      {!compact && (
        <span className="leading-none">
          <span
            className={`block font-display text-lg font-bold tracking-tight ${
              inverted ? "text-white" : "text-ink"
            }`}
          >
            ARXOLON
          </span>
          <span
            className={`block text-[9px] font-bold tracking-[0.34em] ${
              inverted ? "text-white/50" : "text-ink/45"
            }`}
          >
            LAPTOP STORE
          </span>
        </span>
      )}
    </Link>
  );
}

export default Logo;
