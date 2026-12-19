import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { KeyRound, Lock, ShieldCheck, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { isAdminUnlocked, unlockAdmin } from "../api/store";
import { useToast } from "../store/toast";

/**
- Small lock button pinned to the bottom-right corner.
- Management enters the admin password here to reach the dashboard.
 */
export function AdminGate() {
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const pushToast = useToast((s) => s.push);

  const goAdmin = () => {
    setOpen(false);
    setPassword("");
    setError("");
    navigate("/admin");
  };

  const handleUnlock = () => {
    if (isAdminUnlocked()) return goAdmin();
    if (unlockAdmin(password)) {
      pushToast("Welcome to the Arxolon management dashboard.", "success");
      goAdmin();
    } else {
      setError("Incorrect management password.");
    }
  };

  return (
    <>
      <button
        onClick={() => (isAdminUnlocked() ? goAdmin() : setOpen(true))}
        className="group fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-4 sm:bottom-5 sm:right-5 z-40 flex h-12 max-w-[calc(100vw-2rem)] items-center gap-2 rounded-full bg-ink pl-3.5 pr-4 text-white shadow-[0_12px_30px_-8px_rgba(10,14,19,0.6)] transition hover:bg-accent"
        title="Management access"
        aria-label="Management access"
      >
        {isAdminUnlocked() ? (
          <ShieldCheck size={17} className="shrink-0 text-neon group-hover:text-white" />
        ) : (
          <Lock size={16} className="shrink-0" />
        )}
        <span className="truncate text-xs font-bold uppercase tracking-wider">Manage</span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto overflow-x-hidden rounded-3xl bg-white shadow-2xl"
            >
              <div className="relative bg-ink px-4 sm:px-6 pb-7 pt-6 text-white">
                <button
                  onClick={() => setOpen(false)}
                  className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
                  aria-label="Close"
                >
                  <X size={15} />
                </button>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-accent to-neon shadow-lg shadow-accent/40">
                  <KeyRound size={22} />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold">Management Access</h3>
                <p className="mt-1 text-sm text-white/60">
                  Enter the admin password to manage stock, deals and orders.
                </p>
              </div>

              <div className="min-w-0 px-4 sm:px-6 py-6">
                <label className="label" htmlFor="admin-pw">
                  Admin Password
                </label>
                <input
                  id="admin-pw"
                  type="password"
                  autoFocus
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
                  placeholder="••••••••"
                  className="input w-full min-w-0"
                />
                {error && <p className="field-error">{error}</p>}
                <button onClick={handleUnlock} className="btn-primary mt-4 w-full py-3">
                  <Lock size={15} /> Unlock Dashboard
                </button>
                <p className="mt-3 text-center text-xs text-ink/40">
                  Default password: <strong>arxolon@2026</strong> — change it in
                  dashboard settings.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default AdminGate;