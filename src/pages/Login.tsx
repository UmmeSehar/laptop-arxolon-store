import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import { loginUser } from "../api/store";
import { useAuth } from "../store/auth";
import { useToast } from "../store/toast";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const set = useAuth((s) => s.set);
  const pushToast = useToast((s) => s.push);
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = await loginUser(email, password);
    setLoading(false);

    if (result.ok) {
      set(result.user);
      pushToast(`Welcome back, ${result.user.name.split(" ")[0]}!`, "success");
      navigate("/");
    } else {
      setError(result.error);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to view your orders and speed through checkout."
      footer={
        <>
          New to Arxolon?{" "}
          <Link to="/register" className="font-bold text-accent hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label" htmlFor="lg-email">Email</label>
          <input
            id="lg-email"
            type="email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </div>

        <div>
          <label className="label" htmlFor="lg-pw">Password</label>
          <div className="relative">
            <input
              id="lg-pw"
              type={showPw ? "text" : "password"}
              className="input pr-12"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink/40 transition hover:text-ink"
              aria-label="Toggle password visibility"
            >
              {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 font-semibold text-ink/60">
            <input type="checkbox" defaultChecked className="h-4 w-4 accent-accent" />
            Keep me signed in
          </label>
          <Link to="/forgot-password" className="font-bold text-accent hover:underline">
            Forgot password?
          </Link>
        </div>

        {error && (
          <p className="rounded-xl bg-deal/10 px-4 py-3 text-sm font-semibold text-deal">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full py-3.5">
          {loading ? (
            <Loader2 size={17} className="animate-spin" />
          ) : (
            <LogIn size={17} />
          )}
          Sign In
        </button>
      </form>

      <p className="mt-4 rounded-xl bg-white px-4 py-3 text-center text-xs font-semibold text-ink/50 ring-1 ring-ink/8">
        💡 You can also shop and checkout as a guest — an account is optional.
      </p>
    </AuthLayout>
  );
}

export default Login;
