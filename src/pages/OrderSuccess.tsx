import { Link, useParams } from "react-router-dom";
import { CheckCircle2, Package, Truck, MapPin, Phone, Mail } from "lucide-react";
import { getOrder, getSettings } from "../api/store";
import { formatPKR, formatDateTime } from "../lib/format";
import type { PaymentMethod } from "../types";

const PAYMENT_LABEL: Record<PaymentMethod, string> = {
  cod: "Cash on Delivery",
  bank: "Bank Transfer",
  jazzcash: "JazzCash",
};

export function OrderSuccess() {
  const { id } = useParams();
  const order = id ? getOrder(id) : undefined;
  const settings = getSettings();

  if (!order) {
    return (
      <div className="container-x grid place-items-center py-24 text-center">
        <h1 className="font-display text-3xl font-bold">Order not found</h1>
        <p className="mt-2 text-ink/55">We couldn't find this order on this device.</p>
        <Link to="/orders" className="btn-primary mt-6 px-7 py-3">
          Find my orders
        </Link>
      </div>
    );
  }

  return (
    <div className="container-x max-w-3xl py-12">
      <div className="overflow-hidden rounded-3xl border border-ink/8 bg-white shadow-xl">
        {/* Header */}
        <div className="bg-gradient-to-br from-ink to-ink-700 px-7 py-10 text-center text-white">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success shadow-lg shadow-success/40">
            <CheckCircle2 size={32} />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold md:text-3xl">
            Order confirmed!
          </h1>
          <p className="mt-2 text-sm text-white/60">
            Thank you, {order.customer.name.split(" ")[0]} — our team will call
            you shortly to confirm delivery.
          </p>
          <span className="mt-4 inline-block rounded-full border border-white/20 bg-white/10 px-5 py-2 font-display text-lg font-bold tracking-wide">
            {order.id}
          </span>
          <p className="mt-2 text-xs text-white/45">
            Placed on {formatDateTime(order.createdAt)}
          </p>
        </div>

        {/* Details */}
        <div className="grid gap-6 p-7 sm:grid-cols-2">
          <div>
            <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink/50">
              <Package size={15} className="text-accent" /> Items
            </h2>
            <ul className="mt-3 space-y-3">
              {order.items.map((i) => (
                <li key={i.productId} className="flex gap-3">
                  <img
                    src={i.image}
                    alt={i.name}
                    className="h-12 w-12 rounded-lg border border-ink/8 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-clamp-2 text-xs font-bold leading-snug">{i.name}</p>
                    <p className="text-xs text-ink/50">
                      {i.qty} × {formatPKR(i.salePrice)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink/50">
                <MapPin size={15} className="text-accent" /> Delivery
              </h2>
              <p className="mt-2 text-sm leading-relaxed">
                {order.customer.name}
                <br />
                {order.customer.address}, {order.customer.city}
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-sm text-ink/60">
                <Phone size={13} /> {order.customer.phone}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-ink/60">
                <Mail size={13} /> {order.customer.email}
              </p>
            </div>

            <div className="rounded-xl bg-paper p-4 text-sm">
              <div className="flex justify-between">
                <span className="text-ink/55">Payment</span>
                <span className="font-bold">{PAYMENT_LABEL[order.paymentMethod]}</span>
              </div>
              <div className="mt-2 flex justify-between">
                <span className="text-ink/55">Delivery fee</span>
                <span className="font-bold">
                  {order.deliveryFee === 0 ? "FREE" : formatPKR(order.deliveryFee)}
                </span>
              </div>
              <div className="mt-2 flex justify-between border-t border-ink/10 pt-2">
                <span className="font-bold">Total</span>
                <span className="font-display text-lg font-bold text-accent">
                  {formatPKR(order.total)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-success/8 px-4 py-3 text-xs font-bold text-success">
              <Truck size={15} /> Status: {order.status} — track it in My Orders
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 border-t border-ink/8 bg-paper px-7 py-5">
          <Link to="/orders" className="btn-dark flex-1 px-6 py-3 text-sm">
            Track This Order
          </Link>
          <Link to="/shop" className="btn-outline flex-1 px-6 py-3 text-sm">
            Continue Shopping
          </Link>
        </div>
      </div>

      <p className="mt-5 text-center text-xs text-ink/50">
        Need help? Call {settings.phone} or message us on WhatsApp — keep your
        order ID handy.
      </p>
    </div>
  );
}

export default OrderSuccess;
