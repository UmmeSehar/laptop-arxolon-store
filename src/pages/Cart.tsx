import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight, ShieldCheck } from "lucide-react";
import { cartSubtotal, useCart } from "../store/cart";
import { useToast } from "../store/toast";
import { formatPKR } from "../lib/format";
import { getSettings } from "../api/store";

export function Cart() {
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const pushToast = useToast((s) => s.push);
  const navigate = useNavigate();
  const settings = getSettings();

  const subtotal = cartSubtotal(items);
  const deliveryFee = subtotal >= settings.freeDeliveryOver || subtotal === 0 ? 0 : settings.deliveryFee;
  const total = subtotal + deliveryFee;

  return (
    <div className="container-x py-8 md:py-12">
      <nav className="flex items-center gap-1.5 text-xs font-semibold text-ink/45">
        <Link to="/" className="transition hover:text-accent">Home</Link>
        <span>/</span>
        <span className="text-ink">Cart</span>
      </nav>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-3xl font-bold md:text-4xl">Your Cart</h1>
        <p className="flex items-center gap-1.5 text-sm font-semibold text-success">
          <ShieldCheck size={15} /> Checkout as guest — no account needed
        </p>
      </div>

      {items.length === 0 ? (
        <div className="card mt-8 grid place-items-center px-6 py-20 text-center">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-paper">
            <ShoppingBag size={32} className="text-ink/30" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold">Your cart is empty</h2>
          <p className="mt-1 max-w-sm text-sm text-ink/50">
            Browse our catalog and add your favourite laptops — you can check out
            as a guest anytime.
          </p>
          <Link to="/shop" className="btn-primary mt-6 px-7 py-3">
            Shop Laptops <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_360px]">
          {/* Items */}
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.productId} className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                <Link
                  to={`/product/${item.productId}`}
                  className="h-24 w-full shrink-0 overflow-hidden rounded-xl border border-ink/8 bg-paper sm:h-24 sm:w-24"
                >
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </Link>

                <div className="min-w-0 flex-1">
                  <Link
                    to={`/product/${item.productId}`}
                    className="font-bold leading-snug transition hover:text-accent"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-xs text-ink/50">
                    Unit price: {formatPKR(item.salePrice)}
                    {item.price > item.salePrice && (
                      <span className="ml-2 line-through text-ink/35">
                        {formatPKR(item.price)}
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-success">
                    {item.stock <= 5 ? `Only ${item.stock} left in stock` : "In stock"}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="flex items-center gap-1 rounded-full border border-ink/10">
                    <button
                      onClick={() => setQty(item.productId, item.qty - 1)}
                      className="grid h-9 w-9 place-items-center rounded-full text-ink/60 transition hover:bg-paper"
                      aria-label="Decrease"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-7 text-center text-sm font-bold">{item.qty}</span>
                    <button
                      onClick={() => {
                        if (item.qty >= item.stock) {
                          pushToast(`Only ${item.stock} unit(s) in stock.`, "error");
                          return;
                        }
                        setQty(item.productId, item.qty + 1);
                      }}
                      className="grid h-9 w-9 place-items-center rounded-full text-ink/60 transition hover:bg-paper"
                      aria-label="Increase"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <span className="w-28 text-right font-display text-lg font-bold">
                    {formatPKR(item.salePrice * item.qty)}
                  </span>

                  <button
                    onClick={() => {
                      remove(item.productId);
                      pushToast(`Removed "${item.name}".`, "info");
                    }}
                    className="grid h-9 w-9 place-items-center rounded-full text-ink/40 transition hover:bg-deal/10 hover:text-deal"
                    aria-label="Remove"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}

            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline"
            >
              ← Continue shopping
            </Link>
          </div>

          {/* Summary */}
          <aside className="lg:sticky lg:top-36 lg:self-start">
            <div className="rounded-2xl border border-ink/8 bg-white p-6">
              <h2 className="font-display text-lg font-bold">Order Summary</h2>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink/55">Subtotal</dt>
                  <dd className="font-bold">{formatPKR(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink/55">Delivery</dt>
                  <dd className="font-bold">
                    {deliveryFee === 0 ? (
                      <span className="text-success">FREE</span>
                    ) : (
                      formatPKR(deliveryFee)
                    )}
                  </dd>
                </div>
                {deliveryFee > 0 && (
                  <p className="rounded-lg bg-accent/8 p-2.5 text-xs font-semibold text-accent-dark">
                    Add {formatPKR(settings.freeDeliveryOver - subtotal)} more for
                    free delivery.
                  </p>
                )}
                <div className="flex justify-between border-t border-ink/8 pt-3">
                  <dt className="font-display text-base font-bold">Total</dt>
                  <dd className="font-display text-xl font-bold text-accent">
                    {formatPKR(total)}
                  </dd>
                </div>
              </dl>

              <button
                onClick={() => navigate("/checkout")}
                className="btn-primary mt-5 w-full py-3.5"
              >
                Proceed to Checkout <ArrowRight size={16} />
              </button>

              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {["COD", "Bank Transfer", "JazzCash"].map((m) => (
                  <span key={m} className="badge bg-paper text-ink/55">{m}</span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default Cart;
