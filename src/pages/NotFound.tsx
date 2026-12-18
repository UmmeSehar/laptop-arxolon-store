import { Link } from "react-router-dom";
import { Home, SearchX } from "lucide-react";

export function NotFound() {
  return (
    <div className="container-x grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-paper">
          <SearchX size={34} className="text-ink/30" />
        </div>
        <p className="mt-6 font-display text-7xl font-bold tracking-tight text-accent">404</p>
        <h1 className="mt-2 font-display text-2xl font-bold">Page not found</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm text-ink/55">
          The page you're looking for doesn't exist — maybe it was removed, or
          the link is broken.
        </p>
        <Link to="/" className="btn-primary mt-7 px-7 py-3.5">
          <Home size={16} /> Back to Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
