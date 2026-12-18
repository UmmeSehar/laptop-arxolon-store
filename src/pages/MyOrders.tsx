import { useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardList, Loader2, Mail, Search } from "lucide-react";
import { listOrdersByEmail } from "../api/store";
import { useAuth } from "../store/auth";
import { formatPKR, formatDate, cx } from "../lib/format";
import type { Order, OrderStatus } from "../types";

const STATUS_STYLES: Record<OrderStatus, string> = {
  Pending: "bg-gold/15 text-gold",
  Confirmed: "bg-accent/12 text-accent",
  Packed: "bg-purple-100 text-purple-600",
  Shipped: "bg-neon/15 text-teal-600",
  Delivered: "bg-success/12 text-success",
  Cancelled: "bg-deal/12 text-deal",
};

const STEPS: OrderStatus[] = ["Pending", "Confirmed", "Packed", "Shipped", "Delivered"];

function StatusTimeline({ status }: { status: OrderStatus }) {
  if (status === "Cancelled") {
    return (
      <p className="rounded-xl bg-deal/8 px-4 py-2.5 text-sm font-bold text-deal">
        This order was cancelled.
      </p>
    );
  }
  const currentIdx = STEPS.indexOf(status);
  return (
    <ol className="flex items-center gap-1">
      {STEPS.map((step, i) => (
        <li key={step} className="flex flex-1 items-center gap-1">
          <span
            className={cx(
              "grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] font-bold",
              i <= currentIdx ? "bg-accent text-white" : "bg-paper text-ink/40"
            )}
          >
            {i < currentIdx ? "✓" : i + 1}
          </span>
          {i < STEPS.length - 1 && (
            <span
              className={cx(
                "h-0.5 flex-1 rounded",
                i < currentIdx ? "bg-accent" : "bg-paper"
              )}
            />
          )}
        </li>
      ))}
    </ol>
  );
}

function OrderCard({ order }: { order: Order }) {
  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-display text-base font-bold">{order.id}</p>
          <p className="text-xs text-ink/50">Placed {formatDate(order.createdAt)}</p>
        </div>
        <span className={cx("badge", STATUS_STYLES[order.status])}>
          {order.status}
        </span>
      </div>

      <div className="mt-4 rounded-xl bg-paper p-4">
        <StatusTimeline status={order.status} />
        <div className="mt-3 flex justify-between text-[11px] font-semibold text-ink/45">
          <span>Ordered</span>
          <span className="hidden sm:inline">Confirmed</span>
          <span className="hidden sm:inline">Packed</span>
          <span>Shipped</span>
          <span>Delivered</span>
        </div>
      </div>

      <ul className="mt-4 space-y-2.5">
        {order.items.map((i) => (
          <li key={i.productId} className="flex items-center gap-3">
            <img
              src={i.image}
              alt={i.name}
              className="h-11 w-11 rounded-lg border border-ink/8 object-cover"
            />
            <p className="min-w-0 flex-1 text-clamp-2 text-sm font-semibold">
              {i.name}
            </p>
            <span className="text-sm text-ink/50">×{i.qty}</span>
            <span className="w-24 text-right text-sm font-bold">
              {formatPKR(i.salePrice * i.qty)}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ink/8 pt-4">
        <div className="text-xs text-ink/55">
          <p>
            Deliver to: <strong>{order.customer.city}</strong> ·{" "}
            {order.customer.phone}
          </p>
          <p>Payment: <strong className="uppercase">{order.paymentMethod}</strong></p>
        </div>
        <p className="font-display text-lg font-bold">
          Total: <span className="text-accent">{formatPKR(order.total)}</span>
        </p>
      </div>
    </div>
  );
}

export function MyOrders() {
  const user = useAuth((s) => s.user);
  const [email, setEmail] = useState(user?.email ?? "");
  const [orders, setOrders] = useState<Order[] | null>(
    user ? listOrdersByEmail(user.email) : null
  );
  const [loading, setLoading] = useState(false);

  const searchOrders = (value?: string) => {
    const target = (value ?? email).trim();
    if (!target) return;
    setLoading(true);
    setTimeout(() => {
      setOrders(listOrdersByEmail(target));
      setLoading(false);
    }, 350);
  };

  return (
    <div className="container-x max-w-4xl py-10 md:py-14">
      <div className="text-center">
        <span className="eyebrow">Order tracking</span>
        <h1 className="mt-2 font-display text-3xl font-bold md:text-4xl">
          My Orders
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink/55">
          Enter the email you used at checkout to see every order and its live
          status. No account required.
        </p>
      </div>

      <div className="mx-auto mt-7 flex max-w-xl gap-2">
        <div className="relative flex-1">
          <Mail
            size={16}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/35"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && searchOrders()}
            placeholder="your@email.com"
            className="input pl-11"
          />
        </div>
        <button
          onClick={() => searchOrders()}
          disabled={loading}
          className="btn-primary px-6 py-3"
        >
          {loading ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Search size={16} />
          )}
          Find Orders
        </button>
      </div>

      {orders && (
        <div className="mt-9">
          {orders.length === 0 ? (
            <div className="card grid place-items-center px-6 py-16 text-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-paper">
                <ClipboardList size={26} className="text-ink/30" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold">
                No orders found
              </h2>
              <p className="mt-1 max-w-sm text-sm text-ink/50">
                We couldn't find any orders for that email. Try another email or
                start shopping.
              </p>
              <Link to="/shop" className="btn-primary mt-5 px-6 py-2.5 text-sm">
                Shop Laptops
              </Link>
            </div>
          ) : (
            <>
              <p className="mb-4 text-center text-sm font-semibold text-ink/55">
                {orders.length} order{orders.length > 1 ? "s" : ""} found for{" "}
                <strong className="text-ink">{orders[0].customer.email}</strong>
              </p>
              <div className="space-y-5">
                {orders.map((o) => (
                  <OrderCard key={o.id} order={o} />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default MyOrders;
