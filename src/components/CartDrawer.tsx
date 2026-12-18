import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { cartSubtotal, useCart } from "../store/cart";
import { useUI } from "../store/ui";
import { formatPKR } from "../lib/format";
import { getSettings } from "../api/store";

export function CartDrawer() {
  const open = useUI((s) => s.cartOpen);
  const setOpen = useUI((s) => s.setCartOpen);
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const navigate = useNavigate();
  const settings = getSettings();
  const subtotal = cartSubtotal(items);
  const freeDelivery = subtotal >= settings.freeDeliveryOver;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full flex-col bg-white shadow-2xl sm:w-[420px]"
          >
            <div className="flex items-center justify-between border-b border-ink/8 px-5 py-4">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold">
                <ShoppingBag size={18} className="text-accent" /> Your Cart
                <span className="text-sm font-semibold text-ink/40">
                  ({items.length})
                </span>
              </h3>
              <button
                onClick={() => setOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-full bg-paper transition hover:bg-ink hover:text-white"
                aria-label="Close cart"
              >
                <X size={17} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-paper">
                  <ShoppingBag size={30} className="text-ink/30" />
                </div>
                <div>
                  <p className="font-display text-lg font-bold">Your cart is empty</p>
                  <p className="mt-1 text-sm text-ink/50">
                    Add a laptop you love — no login needed.
                  </p>
                </div>
                <button onClick={() => { setOpen(false); navigate("/shop"); }} className="btn-primary px-6 py-3 text-sm">
                  Browse Laptops
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-4">
                  {!freeDelivery && (
                    <div className="mb-4 rounded-xl bg-accent/8 p-3 text-xs font-semibold text-accent-dark">
                      Add{" "}
                      {formatPKR(settings.freeDeliveryOver - subtotal)} more for{" "}
                      <strong>free nationwide delivery</strong>.
                    </div>
                  )}
                  <ul className="space-y-4">
                    {items.map((item) => (
                      <li key={item.productId} className="flex gap-3.5">
                        <Link
                          to={`/product/${item.productId}`}
                          onClick={() => setOpen(false)}
                          className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-ink/8 bg-paper"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        </Link>
                        <div className="min-w-0 flex-1">
                          <Link
                            to={`/product/${item.productId}`}
                            onClick={() => setOpen(false)}
                            className="text-clamp-2 text-sm font-semibold leading-snug hover:text-accent"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-1 text-sm font-bold text-accent">
                            {formatPKR(item.salePrice)}
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center gap-1 rounded-full border border-ink/10">
                              <button
                                onClick={() => setQty(item.productId, item.qty - 1)}
                                className="grid h-7 w-7 place-items-center rounded-full text-ink/60 transition hover:bg-paper"
                                aria-label="Decrease quantity"
                              >
                                <Minus size={13} />
                              </button>
                              <span className="w-6 text-center text-sm font-bold">
                                {item.qty}
                              </span>
                              <button
                                onClick={() => setQty(item.productId, item.qty + 1)}
                                className="grid h-7 w-7 place-items-center rounded-full text-ink/60 transition hover:bg-paper"
                                aria-label="Increase quantity"
                              >
                                <Plus size={13} />
                              </button>
                            </div>
                            <button
                              onClick={() => remove(item.productId)}
                              className="grid h-8 w-8 place-items-center rounded-full text-ink/40 transition hover:bg-deal/10 hover:text-deal"
                              aria-label="Remove item"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-ink/8 bg-paper px-5 py-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ink/60">Subtotal</span>
                    <span className="font-display text-xl font-bold">
                      {formatPKR(subtotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink/50">
                    {freeDelivery ? (
                      <span className="font-semibold text-success">
                        ✓ Free delivery applied
                      </span>
                    ) : (
                      `Delivery fee ${formatPKR(settings.deliveryFee)} added at checkout`
                    )}
                  </p>
                  <button
                    onClick={() => {
                      setOpen(false);
                      navigate("/checkout");
                    }}
                    className="btn-primary mt-3 w-full py-3.5"
                  >
                    Checkout — No Login Needed
                  </button>
                  <button
                    onClick={() => {
                      setOpen(false);
                      navigate("/cart");
                    }}
                    className="mt-2 w-full py-2 text-center text-sm font-semibold text-ink/55 transition hover:text-ink"
                  >
                    View full cart
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export default CartDrawer;
